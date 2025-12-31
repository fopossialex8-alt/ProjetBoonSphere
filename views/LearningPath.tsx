
import React, { useState } from 'react';
import Mascot from '../components/Mascot';
import { playCameroonianAudio } from '../services/geminiService';

const STAGES = [
  { 
    id: 1, 
    title: "Le Verbe des Ancêtres", 
    desc: "Maîtrisez les 36 caractères de l'alphabet Ngiembɔɔn.", 
    content: "L'alphabet Ngiembɔɔn est le socle de notre savoir. Sans lui, le message de biosécurité ne peut être entendu.",
    quiz: { q: "Combien de caractères compte l'alphabet sacré ?", options: ["24", "36", "48"], correct: 1 },
    icon: "🗣️", 
    points: 100 
  },
  { 
    id: 2, 
    title: "L'Ombre du Mal (PPA)", 
    desc: "Comprendre comment le virus de la PPA voyage.", 
    content: "Le virus est un voyageur infatigable. Il se cache dans les habits, les bottes et les outils de celui qui néglige les rites.",
    quiz: { q: "Où se cache principalement l'ennemi invisible ?", options: ["Dans les nuages", "Sur les vêtements et outils", "Dans le vent"], correct: 1 },
    icon: "🧬", 
    points: 200 
  },
  { 
    id: 3, 
    title: "Les Barrières de Vie", 
    desc: "Apprenez les gestes de désinfection profonde.", 
    content: "Une barrière n'est pas faite de pierre, mais de discipline. Le nettoyage régulier est le premier rituel de protection.",
    quiz: { q: "Quel est le premier geste de protection ?", options: ["Le nettoyage régulier", "Le sacrifice rituel", "La fuite"], correct: 0 },
    icon: "✨", 
    points: 300 
  },
  { 
    id: 4, 
    title: "L'Appel du Signalement", 
    desc: "Comment donner l'alerte sans rompre l'harmonie.", 
    content: "Celui qui voit le danger doit parler vite mais avec sagesse. Alerter le délégué est un acte de bravoure.",
    quiz: { q: "À qui faut-il parler en premier ?", options: ["Au marché", "Au délégué sanitaire", "À personne"], correct: 1 },
    icon: "📢", 
    points: 400 
  },
  { 
    id: 5, 
    title: "Le Regard de l'Expert", 
    desc: "Identifier les signes avant-coureurs sur le cheptel.", 
    content: "Un porc qui ne mange plus est un porc qui nous parle. Écoutez son silence.",
    quiz: { q: "Quel est le premier signe d'alerte chez le porc ?", options: ["La danse", "Le refus de manger", "Le rire"], correct: 1 },
    icon: "👁️", 
    points: 500 
  },
  { 
    id: 6, 
    title: "La Loi et la Coutume", 
    desc: "Respecter les décrets du MINEPIA et du village.", 
    content: "La loi de l'État et la coutume du village ne font qu'un quand il s'agit de protéger la vie.",
    quiz: { q: "Pourquoi respecter les décrets ?", options: ["Pour la peur", "Pour protéger la vie", "Pour l'argent"], correct: 1 },
    icon: "📜", 
    points: 600 
  },
  { 
    id: 7, 
    title: "Le Renouveau Vert", 
    desc: "Réintroduire la vie après l'assainissement.", 
    content: "Après la tempête, la vie revient toujours. Mais elle doit être introduite avec une prudence infinie.",
    quiz: { q: "Quand peut-on ramener des porcs ?", options: ["Tout de suite", "Après assainissement complet", "Jamais"], correct: 1 },
    icon: "♻️", 
    points: 700 
  },
  { 
    id: 8, 
    title: "Maître de BoonSphere", 
    desc: "Devenez le guide de votre propre communauté.", 
    content: "Le savoir est comme l'eau : s'il ne coule pas, il se gâte. Partagez ce que vous avez appris.",
    quiz: { q: "Quel est le rôle final de l'initié ?", options: ["Garder le secret", "Partager le savoir", "Dormir"], correct: 1 },
    icon: "👑", 
    points: 1000 
  }
];

const LearningPath: React.FC = () => {
  const [level, setLevel] = useState(0);
  const [activeStage, setActiveStage] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [cauris, setCauris] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

  const handleComplete = () => {
    if (quizAnswer === STAGES[level].quiz.correct) {
      setCauris(c => c + STAGES[level].points);
      setLevel(l => l + 1);
      setShowQuiz(false);
      setActiveStage(null);
      setQuizAnswer(null);
      alert("L'Oracle est satisfait ! Tu passes à l'étape suivante.");
    } else {
      alert("Ton esprit n'est pas encore assez clair. Relis le savoir du sage.");
    }
  };

  return (
    <div className="min-h-screen py-10 sm:py-20 px-4 max-w-5xl mx-auto">
      <Mascot contextMessage={activeStage === null ? "Choisis ton quartier dans le village de l'apprentissage." : "Écoute bien, car la question rituelle approche."} />
      
      <header className="text-center mb-20 animate-fade-in">
        <h2 className="text-4xl sm:text-7xl font-black font-traditional text-[#2d1b0d] mb-4">Le Village de l'Initié</h2>
        <div className="inline-flex items-center gap-6 bg-white px-10 py-4 rounded-[2.5rem] border-4 border-[#d4a373] shadow-2xl">
          <div className="w-10 h-10 bg-[#d4a373] rounded-full flex items-center justify-center text-white shadow-lg">
             <i className="fas fa-gem"></i>
          </div>
          <span className="text-3xl font-black text-[#2d1b0d] tracking-tighter">{cauris} Cauris</span>
        </div>
      </header>

      {activeStage === null ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in">
          {STAGES.map((s, i) => (
            <div 
              key={s.id}
              onClick={() => i <= level && setActiveStage(i)}
              className={`p-10 rounded-[3rem] border-4 flex flex-col items-center text-center gap-6 transition-all relative group ${
                i === level ? 'bg-white border-[#d4a373] shadow-2xl scale-105 cursor-pointer ring-8 ring-[#d4a373]/5' :
                i < level ? 'bg-green-50 border-green-200 cursor-pointer' : 'bg-stone-100 border-transparent opacity-40 grayscale pointer-events-none'
              }`}
            >
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-xl transition-transform group-hover:rotate-12 ${i <= level ? 'bg-[#2d1b0d] text-white' : 'bg-stone-200 text-stone-400'}`}>
                {s.icon}
              </div>
              <div>
                <h4 className="text-lg font-black font-traditional text-[#2d1b0d]">{s.title}</h4>
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-2">Niveau {s.id}</p>
              </div>
              {i < level && <i className="fas fa-check-circle text-green-500 absolute top-6 right-6 text-xl"></i>}
              {i === level && <div className="absolute -top-4 bg-red-600 text-white text-[8px] font-black px-4 py-1 rounded-full uppercase tracking-widest animate-pulse shadow-lg">En cours</div>}
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-[4rem] shadow-2xl border-b-[20px] border-[#d4a373] overflow-hidden animate-slide-up p-8 sm:p-20">
           {!showQuiz ? (
             <div className="text-center space-y-12">
                <div className="w-32 h-32 bg-[#fcf6e5] rounded-[2.5rem] flex items-center justify-center text-7xl mx-auto shadow-inner border-4 border-[#d4a373]">
                   {STAGES[activeStage].icon}
                </div>
                <h3 className="text-3xl sm:text-5xl font-black font-traditional text-[#2d1b0d]">{STAGES[activeStage].title}</h3>
                <div className="bg-stone-50 p-8 sm:p-12 rounded-[3rem] border-4 border-dashed border-stone-200 relative">
                   <p className="text-xl sm:text-3xl italic text-stone-700 leading-relaxed font-traditional">
                     "{STAGES[activeStage].content}"
                   </p>
                   <button 
                     onClick={() => playCameroonianAudio(STAGES[activeStage].content)}
                     className="absolute -bottom-6 right-10 w-16 h-16 bg-[#2d1b0d] text-white rounded-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center text-xl"
                   >
                     <i className="fas fa-volume-up"></i>
                   </button>
                </div>
                <button 
                  onClick={() => setShowQuiz(true)}
                  className="bg-[#2d1b0d] text-white px-12 py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-[#8b4513] transition-all flex items-center gap-4 mx-auto"
                >
                  Défier l'Oracle <i className="fas fa-star text-amber-500"></i>
                </button>
                <button onClick={() => setActiveStage(null)} className="text-stone-400 font-bold uppercase tracking-widest text-[10px] hover:text-[#2d1b0d] transition-colors">
                  Retour au Village
                </button>
             </div>
           ) : (
             <div className="space-y-12">
                <h4 className="text-center text-[10px] font-black uppercase text-[#d4a373] tracking-[0.4em]">Rituel de Validation</h4>
                <p className="text-2xl sm:text-4xl font-black font-traditional text-[#2d1b0d] text-center">
                  {STAGES[activeStage].quiz.q}
                </p>
                <div className="grid grid-cols-1 gap-6">
                   {STAGES[activeStage].quiz.options.map((opt, idx) => (
                     <button 
                        key={idx}
                        onClick={() => setQuizAnswer(idx)}
                        className={`p-8 rounded-[2rem] border-4 text-left font-black transition-all text-xl ${
                          quizAnswer === idx ? 'bg-[#d4a373] border-[#2d1b0d] text-[#2d1b0d] shadow-xl translate-x-4' : 'bg-stone-50 border-stone-100 hover:border-[#d4a373]'
                        }`}
                     >
                       <span className="mr-6 opacity-30">{idx + 1}.</span> {opt}
                     </button>
                   ))}
                </div>
                <div className="flex justify-center gap-6 pt-10">
                   <button 
                    onClick={() => setShowQuiz(false)}
                    className="px-10 py-5 rounded-2xl bg-stone-100 text-stone-500 font-bold uppercase text-xs"
                   >
                     Réviser
                   </button>
                   <button 
                    onClick={handleComplete}
                    disabled={quizAnswer === null}
                    className="px-12 py-5 rounded-2xl bg-[#2d1b0d] text-white font-black uppercase text-xs shadow-2xl disabled:opacity-50"
                   >
                     Valider le Savoir
                   </button>
                </div>
             </div>
           )}
        </div>
      )}
    </div>
  );
};

export default LearningPath;
