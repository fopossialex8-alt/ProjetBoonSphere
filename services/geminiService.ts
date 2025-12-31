
import { GoogleGenAI, Modality, Type, LiveServerMessage } from "@google/genai";

let audioContext: AudioContext | null = null;

async function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  }
  if (audioContext.state === 'suspended') {
    await audioContext.resume();
  }
  return audioContext;
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const playCameroonianAudio = async (text: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `Tu es Nshʉ̀, le Sage Notable du village Ngiembɔɔn. 
    TA VOIX : Grave, posée, à vitesse moyenne (ni trop lente, ni trop rapide), avec l'autorité d'un ancien du village.
    STRUCTURE OBLIGATOIRE DE TA RÉPONSE :
    1. Prononce d'abord clairement en français : "${text}".
    2. Marque un silence solennel de 1.5 seconde environ.
    3. Traduis ensuite exactement le même sens en langue Ngiembɔɔn avec un ton local authentique et une vitesse modérée.
    CONSIGNE LINGUISTIQUE : Le Ngiembɔɔn est une langue à tons. Accentue bien les tons sur les voyelles pour que les villageois comprennent parfaitement ton message de sagesse.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const ctx = await getAudioContext();
      const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      source.start();
      return true;
    }
    return false;
  } catch (error) {
    console.warn("Audio fallback logic", error);
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    synth.speak(utterance);
    return false;
  }
};

export const fetchLatestSanitaryNews = async () => {
  if (!navigator.onLine) return { text: "Connectez-vous pour les nouvelles du village.", sources: [] };
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Donne-moi une nouvelle sanitaire brève (max 15 mots) sur l'élevage au Cameroun.",
      config: { tools: [{ googleSearch: {} }] },
    });
    return { text: response.text, sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] };
  } catch (e) {
    return { text: "Veillez sur la santé de vos bêtes.", sources: [] };
  }
};

export const findNearbyVetServices = async (lat?: number, lng?: number) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite-latest",
      contents: "Services vétérinaires et centres de santé porcine au Cameroun.",
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: (lat !== undefined && lng !== undefined) ? { latitude: lat, longitude: lng } : undefined
          }
        }
      },
    });
    return { 
      text: response.text || "Consultation de la carte des soins.", 
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] 
    };
  } catch (e) {
    return { text: "La carte des sages est momentanément voilée.", links: [] };
  }
};

export const connectToLiveGuardian = async (params: { 
  onTranscript: (text: string, isUser: boolean) => void, 
  onInterrupted: () => void,
  onAudioStateChange: (isTalking: boolean) => void
}) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
  const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const outputNode = outputAudioContext.createGain();
  outputNode.connect(outputAudioContext.destination);
  const sources = new Set<AudioBufferSourceNode>();
  let nextStartTime = 0;
  
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

  const sessionPromise = ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-09-2025',
    callbacks: {
      onopen: () => {
        const source = inputAudioContext.createMediaStreamSource(stream);
        const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
        scriptProcessor.onaudioprocess = (event) => {
          const inputData = event.inputBuffer.getChannelData(0);
          const l = inputData.length;
          const int16 = new Int16Array(l);
          for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
          const pcmBlob = {
            data: encode(new Uint8Array(int16.buffer)),
            mimeType: 'audio/pcm;rate=16000',
          };
          sessionPromise.then((session) => {
            try { session.sendRealtimeInput({ media: pcmBlob }); } catch(e) {}
          });
        };
        source.connect(scriptProcessor);
        scriptProcessor.connect(inputAudioContext.destination);
      },
      onmessage: async (message: LiveServerMessage) => {
        if (message.serverContent?.outputTranscription) params.onTranscript(message.serverContent.outputTranscription.text, false);
        else if (message.serverContent?.inputTranscription) params.onTranscript(message.serverContent.inputTranscription.text, true);

        const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          params.onAudioStateChange(true);
          nextStartTime = Math.max(nextStartTime, outputAudioContext.currentTime);
          const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
          const source = outputAudioContext.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(outputNode);
          source.start(nextStartTime);
          nextStartTime += audioBuffer.duration;
          sources.add(source);
          source.onended = () => {
            sources.delete(source);
            if (sources.size === 0) params.onAudioStateChange(false);
          };
        }

        if (message.serverContent?.interrupted) {
          params.onInterrupted();
          params.onAudioStateChange(false);
          sources.forEach(s => { try { s.stop(); } catch(e) {} });
          sources.clear();
          nextStartTime = 0;
        }
      },
      onerror: (e) => console.error("Live Error", e),
      onclose: () => console.log("Live Closed"),
    },
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
      systemInstruction: 'Tu es Nshʉ̀, le Sage Notable. Aide les éleveurs. Parle toujours en Français d abord, marque une pause nette, puis traduis en Ngiembɔɔn à vitesse moyenne.',
      outputAudioTranscription: {},
      inputAudioTranscription: {},
    }
  });

  return sessionPromise;
};

export const askCulturalContext = async (p: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const res = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: p });
  return res.text;
};

export const generateTermImage = async (t: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A clean, educational illustration for a veterinary term: ${t}. Traditional Cameroonian context, bright colors, realistic but diagram-like style.` }],
      },
    });
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (e) {
    console.error("Image gen error", e);
    return null;
  }
};

export const generateQuiz = async (role: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Génère un quiz de 3 questions pour le rôle de ${role} dans le contexte de la Peste Porcine Africaine (PPA) et de la culture Ngiembɔɔn au Cameroun.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER }
                },
                required: ["id", "question", "options", "correctIndex"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (e) {
    return {
      questions: [
        { id: 1, question: "Quel est l'ennemi invisible de nos élevages ?", options: ["Le vent", "Le virus PPA", "Le soleil"], correctIndex: 1 },
        { id: 2, question: "Comment appelle-t-on le Notable sage dans BoonSphere ?", options: ["Le Guide", "Nshʉ̀", "L'Oracle"], correctIndex: 1 },
        { id: 3, question: "Que faire en premier lors d'un cas suspect ?", options: ["Alerter le Délégué", "Le cacher", "Le vendre"], correctIndex: 0 }
      ]
    };
  }
};
