
import React, { useState } from 'react';
import { User, TermRecord } from '../types';
import Mascot from '../components/Mascot';

interface Props {
  user: User;
  terms: TermRecord[];
  setTerms: React.Dispatch<React.SetStateAction<TermRecord[]>>;
}

const ModeratorSpace: React.FC<Props> = ({ user, terms, setTerms }) => {
  const pendingTerms = terms.filter(t => t.statut === 'en_attente');
  const [selectedTerm, setSelectedTerm] = useState<TermRecord | null>(null);

  const handleAction = (id: string, status: 'valide' | 'rejete') => {
    setTerms(prev => prev.map(t => t.id === id ? { ...t, statut: status } : t));
    setSelectedTerm(null);
    alert(`Le terme a été ${status === 'valide' ? 'validé' : 'rejeté'}.`);
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-6 py-8 animate-fade-in space-y-8 will-change-contents">
      <Mascot userRole={user.role} contextMessage={pendingTerms.length > 0 ? `${pendingTerms.length} termes attendent ton verdict.` : "Rien à valider."} />
      
      <header className="bg-[#2d1b0d] p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-xl text-center sm:text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 text-7xl sm:text-9xl text-[#d4a373]">
           <i className="fas fa-gavel"></i>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black font-traditional text-[#d4a373] relative z-10">Cénacle des Sages</h2>
        <p className="text-white/50 font-bold uppercase tracking-[0.3em] text-[9px] mt-2 relative z-10">Épuration du Lexique</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Liste responsive compacte */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#2d1b0d] px-2">En Attente</h3>
          <div className="grid grid-cols-1 gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
            {pendingTerms.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl text-center border-2 border-dashed border-stone-100 opacity-50">
                <p className="text-xs font-bold text-stone-400">Silence total...</p>
              </div>
            ) : (
              pendingTerms.map(term => (
                <button 
                  key={term.id}
                  onClick={() => setSelectedTerm(term)}
                  className={`p-5 rounded-2xl text-left transition-all border-2 flex items-center justify-between group ${selectedTerm?.id === term.id ? 'bg-[#d4a373] border-[#2d1b0d] text-[#2d1b0d]' : 'bg-white border-transparent text-stone-700 shadow-sm'}`}
                >
                  <div className="truncate">
                    <p className="font-black text-sm truncate">{term.termeFr}</p>
                    <p className="text-[9px] uppercase font-bold opacity-60">{term.auteur}</p>
                  </div>
                  <i className="fas fa-chevron-right text-xs opacity-30"></i>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Détail fluide */}
        <div className="lg:col-span-8">
          {selectedTerm ? (
            <div className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-lg overflow-hidden border-t-8 border-[#d4a373] animate-slide-up">
              <div className="p-8 sm:p-12 space-y-8">
                <div className="space-y-2">
                   <h3 className="text-3xl font-black font-traditional text-[#2d1b0d]">{selectedTerm.termeFr}</h3>
                   <p className="text-xl text-[#8b4513] font-black italic">{selectedTerm.termeNgiem}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-stone-50">
                   <ModeratorInfo label="Définition" content={selectedTerm.definition} italic />
                   <ModeratorInfo label="Contexte" content={selectedTerm.contexte} />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => handleAction(selectedTerm.id, 'valide')}
                    className="flex-1 bg-[#2d1b0d] text-white py-4 rounded-xl font-black uppercase text-[9px] shadow-lg active:scale-95 transition-all"
                  >
                    Valider le Savoir
                  </button>
                  <button 
                    onClick={() => handleAction(selectedTerm.id, 'rejete')}
                    className="flex-1 bg-white text-red-600 border border-red-100 py-4 rounded-xl font-black uppercase text-[9px] active:scale-95 transition-all"
                  >
                    Écarter
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-10 bg-stone-50 rounded-[2rem] border-2 border-dashed border-stone-100 opacity-40">
              <i className="fas fa-eye text-5xl text-stone-200 mb-4"></i>
              <p className="text-sm font-black font-traditional text-stone-300 uppercase tracking-widest">Choisir un terme à examiner</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ModeratorInfo = ({ label, content, italic = false }: { label: string, content: string, italic?: boolean }) => (
  <div className="space-y-1">
    <p className="text-[8px] font-black uppercase text-stone-400 tracking-widest">{label}</p>
    <p className={`text-stone-800 text-sm leading-snug font-bold ${italic ? 'italic font-traditional' : ''}`}>{content || "—"}</p>
  </div>
);

export default ModeratorSpace;
