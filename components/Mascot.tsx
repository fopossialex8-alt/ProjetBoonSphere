
import React, { useState, useEffect, useRef } from 'react';
import { playCameroonianAudio, connectToLiveGuardian } from '../services/geminiService';
import { UserRole } from '../types';

interface MascotProps {
  userRole?: UserRole;
  contextMessage?: string;
}

const Mascot: React.FC<MascotProps> = ({ userRole = UserRole.PUBLIC, contextMessage }) => {
  const [state, setState] = useState<'idle' | 'talking' | 'listening' | 'live'>('idle');
  const [showBubble, setShowBubble] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState<{ text: string, isUser: boolean }[]>([]);
  const liveSessionRef = useRef<any>(null);

  const educationalPhrases = [
    "La biosécurité protège notre héritage et nos familles.",
    "Un bétail bien gardé est une richesse pour tout le village.",
    "Écoutez bien les tons de ma voix pour apprendre le Ngiembɔɔn.",
    "Le savoir est une graine qu'il faut arroser chaque jour.",
    "Bienvenue dans le sanctuaire BoonSphere."
  ];

  const [currentPhraseIdx, setCurrentPhraseIdx] = useState(0);

  const getGreeting = () => {
    if (contextMessage) return contextMessage;
    if (userRole === UserRole.ADMIN) return "Noble Alex, le sanctuaire est prêt pour ton inspection.";
    if (userRole === UserRole.CONTRIBUTOR) return "Carol, ta sagesse enrichit notre lexique aujourd'hui.";
    return educationalPhrases[currentPhraseIdx];
  };

  const handleSpeak = async () => {
    if (state !== 'idle') return;
    
    const phrase = getGreeting();
    setState('talking');
    setShowBubble(true);
    
    // Rotation pour l'apprentissage
    setCurrentPhraseIdx((prev) => (prev + 1) % educationalPhrases.length);
    
    await playCameroonianAudio(phrase);
    
    setTimeout(() => {
      setState('idle');
      // La bulle reste visible pour lecture sans flou background
      setTimeout(() => setShowBubble(false), 8000);
    }, 6000);
  };

  const toggleLive = async () => {
    if (state === 'live') {
      liveSessionRef.current?.close();
      liveSessionRef.current = null;
      setState('idle');
      setLiveTranscript([]);
      setShowBubble(false);
      return;
    }

    setState('live');
    setShowBubble(true);
    try {
      const session = await connectToLiveGuardian({
        onTranscript: (text, isUser) => {
          setLiveTranscript(prev => [...prev.slice(-1), { text, isUser }]);
        },
        onInterrupted: () => setState('idle'),
        onAudioStateChange: (isTalking) => setState(isTalking ? 'talking' : 'listening')
      });
      liveSessionRef.current = session;
    } catch (e) {
      console.error(e);
      setState('idle');
      setShowBubble(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-[700] flex flex-col items-start pointer-events-none select-none">
      
      {/* Bulle de Dialogue Épurée (Sans Flou de fond sale) */}
      {(showBubble || state !== 'idle') && (
        <div className="pointer-events-auto bg-white border-2 border-amber-600 p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] mb-4 max-w-[280px] animate-fade-in relative">
          <div className="space-y-4">
            {state === 'live' ? (
              <div className="space-y-2">
                {liveTranscript.map((t, i) => (
                  <p key={i} className={`text-[11px] leading-tight font-bold ${t.isUser ? 'text-stone-400 text-right' : 'text-amber-800'}`}>
                    {t.isUser ? 'Moi: ' : 'Nshʉ̀: '}{t.text}
                  </p>
                ))}
                {liveTranscript.length === 0 && <p className="text-[10px] animate-pulse text-stone-400 italic">Nshʉ̀ écoute...</p>}
              </div>
            ) : (
              <div className="space-y-2">
                 <p className="text-[14px] font-black font-trad text-stone-800 leading-tight">
                    {getGreeting()}
                 </p>
                 <div className="flex items-center gap-2 pt-1">
                    <div className="h-1 w-6 bg-amber-500 rounded-full"></div>
                    <span className="text-[7px] text-amber-600 font-black uppercase tracking-widest">Notable Nshʉ̀</span>
                 </div>
              </div>
            )}
            
            <div className="flex gap-2 pt-2">
              <button 
                onClick={toggleLive} 
                className={`flex-1 py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all ${state === 'live' ? 'bg-red-600 text-white shadow-inner' : 'bg-stone-900 text-white shadow-md pointer-events-auto hover:bg-black active:scale-95'}`}
              >
                {state === 'live' ? 'Arrêter' : 'Conversation Live'}
              </button>
            </div>
          </div>
          {/* Flèche Bulle */}
          <div className="absolute -bottom-2 left-10 w-4 h-4 bg-white border-b-2 border-r-2 border-amber-600 transform rotate-45 -translate-x-1/2"></div>
        </div>
      )}

      {/* Mascotte Svg Optimisée */}
      <div 
        onClick={handleSpeak}
        className={`pointer-events-auto cursor-pointer transition-all duration-300 ${state !== 'idle' ? 'scale-110' : 'hover:scale-105 active:scale-95'}`}
      >
        <svg viewBox="0 0 200 200" className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-xl overflow-visible">
          <ellipse cx="100" cy="185" rx="40" ry="6" fill="rgba(0,0,0,0.1)" />
          
          <g className={state === 'talking' ? 'animate-talk' : state === 'listening' ? 'animate-listen' : 'animate-head-bob'}>
            {/* Corps */}
            <ellipse cx="100" cy="135" rx="50" ry="35" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.5" />
            {/* Tête */}
            <circle cx="100" cy="95" r="40" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.5" />
            {/* Chapeau de Notable */}
            <path d="M 65 75 Q 100 30 135 75" fill="#2d1b0d" stroke="#d4a373" strokeWidth="2.5" />
            <circle cx="100" cy="45" r="4" fill="#d4a373" />
            
            {/* Yeux */}
            <g className="animate-blink">
              <circle cx="85" cy="90" r="4" fill="#1c1917" />
              <circle cx="115" cy="90" r="4" fill="#1c1917" />
            </g>

            {/* Groin */}
            <ellipse cx="100" cy="112" rx="12" ry="8" fill="#f9a8d4" stroke="#be185d" strokeWidth="2" />
            
            {/* Bouche qui parle */}
            <g className={state === 'talking' ? 'animate-mouth-scale' : ''} style={{ transformOrigin: '100px 135px' }}>
              <path d="M 92 135 Q 100 142 108 135" fill="none" stroke="#be185d" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </div>

      <style>{`
        @keyframes head-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes talk { 0%, 100% { transform: translateY(-1px); } 50% { transform: translateY(1px); } }
        @keyframes blink { 0%, 95%, 100% { transform: scaleY(1); } 97% { transform: scaleY(0.1); } }
        @keyframes listen { 0%, 100% { transform: rotate(-1deg); } 50% { transform: rotate(1deg); } }
        .animate-head-bob { animation: head-bob 6s ease-in-out infinite; }
        .animate-talk { animation: talk 0.2s ease-in-out infinite; }
        .animate-blink { animation: blink 5s infinite; transform-origin: 100px 90px; }
        .animate-listen { animation: listen 1s ease-in-out infinite; transform-origin: center; }
      `}</style>
    </div>
  );
};

export default Mascot;
