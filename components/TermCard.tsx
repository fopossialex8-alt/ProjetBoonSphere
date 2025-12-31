
import React, { useState } from 'react';
import { TermRecord } from '../types';
import { playCameroonianAudio } from '../services/geminiService';

interface TermCardProps {
  term: TermRecord;
}

const TermCard: React.FC<TermCardProps> = ({ term }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePlay = async () => {
    setIsPlaying(true);
    await playCameroonianAudio(term.termeFr); // Note: playCameroonianAudio gère déjà le bilingue
    setIsPlaying(false);
  };

  return (
    <div className={`bg-white rounded-3xl overflow-hidden shadow-xl border-b-8 border-amber-600 group transition-all duration-300 ${isExpanded ? 'col-span-full' : 'hover:-translate-y-2'}`}>
      <div className={`relative ${isExpanded ? 'h-64' : 'aspect-video'} overflow-hidden bg-stone-100`}>
        <img 
          src={term.imageUrl} 
          alt={term.termeFr} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
          {term.idFiche}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="max-w-[70%]">
            <h3 className="text-2xl font-bold font-traditional text-stone-800 leading-tight">{term.termeFr}</h3>
            <p className="text-amber-600 font-bold italic truncate">{term.termeNgiem}</p>
          </div>
          <button 
            onClick={handlePlay}
            disabled={isPlaying}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-md shrink-0 ${isPlaying ? 'bg-stone-200' : 'bg-amber-100 hover:bg-amber-200 text-amber-700 active:scale-95'}`}
          >
            <i className={`fas ${isPlaying ? 'fa-spinner fa-spin' : 'fa-volume-up'} text-xl`}></i>
          </button>
        </div>

        <div className="flex gap-2 mb-4 overflow-hidden">
          <span className="bg-stone-100 text-stone-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter border border-stone-200 whitespace-nowrap">
            {term.domaine}
          </span>
          {term.sousDomaine && (
            <span className="bg-amber-50 text-amber-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter border border-amber-100 whitespace-nowrap">
              {term.sousDomaine}
            </span>
          )}
        </div>

        <p className={`text-stone-700 leading-relaxed mb-4 text-sm ${isExpanded ? '' : 'line-clamp-2 italic opacity-70'}`}>
          {term.definition}
        </p>

        {isExpanded && (
          <div className="mt-6 pt-6 border-t border-stone-100 space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Contexte d'utilisation</h4>
                <p className="text-sm text-stone-600 italic leading-snug">"{term.contexte || 'N/A'}"</p>
              </div>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Synonymes</h4>
                <p className="text-sm text-stone-600 font-medium">{term.synonymes || 'N/A'}</p>
              </div>
            </div>
            
            <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
              <h4 className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mb-2">Référence Sanitaire (SR)</h4>
              <p className="text-xs font-bold text-amber-700">{term.sourceDefinition || 'N/A'}</p>
            </div>
          </div>
        )}

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-amber-700 font-bold text-[10px] uppercase tracking-widest hover:underline flex items-center gap-2 mt-2 transition-all"
        >
          {isExpanded ? (
            <><i className="fas fa-chevron-up"></i> Fermer</>
          ) : (
            <><i className="fas fa-chevron-down"></i> Détails</>
          )}
        </button>
      </div>
    </div>
  );
};

export default TermCard;
