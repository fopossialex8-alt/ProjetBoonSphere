import React, { useState } from 'react';
import { INITIAL_TERMS } from '../constants';
import { TermRecord } from '../types';
import { playCameroonianAudio } from '../services/geminiService';

const Fiches: React.FC = () => {
  const [selectedFiche, setSelectedFiche] = useState<TermRecord | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
      <header className="border-b border-stone-100 pb-10">
        <h2 className="text-4xl font-black font-trad">Les Fiches</h2>
        <p className="text-stone-400 text-sm mt-2">Savoirs techniques de biosécurité.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {INITIAL_TERMS.map((fiche) => (
          <div 
            key={fiche.id} 
            className="card-clean overflow-hidden cursor-pointer hover:border-amber-500"
            onClick={() => setSelectedFiche(fiche)}
          >
            <div className="h-48 overflow-hidden">
              <img src={fiche.imageUrl} alt={fiche.termeFr} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-stone-800">{fiche.termeFr}</h3>
                <span className="text-[9px] font-bold bg-stone-100 px-2 py-1 rounded text-stone-500 uppercase">{fiche.idFiche}</span>
              </div>
              <p className="text-amber-600 font-bold text-sm italic">{fiche.termeNgiem}</p>
              <p className="text-stone-500 text-xs line-clamp-2 italic">"{fiche.definition}"</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal épuré */}
      {selectedFiche && (
        <div className="fixed inset-0 z-[150] bg-stone-900/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative">
            <button 
              onClick={() => setSelectedFiche(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center z-10"
            >
              <i className="fas fa-times text-stone-400"></i>
            </button>

            <img src={selectedFiche.imageUrl} className="w-full h-64 object-cover" alt="Detail" />
            
            <div className="p-8 space-y-6">
               <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div>
                    <h2 className="text-3xl font-black font-trad">{selectedFiche.termeFr}</h2>
                    <p className="text-xl text-amber-600 font-bold italic mt-1">{selectedFiche.termeNgiem}</p>
                  </div>
                  <button 
                    onClick={() => playCameroonianAudio(selectedFiche.termeNgiem)}
                    className="w-12 h-12 bg-stone-900 text-white rounded-2xl flex items-center justify-center hover:bg-amber-500 transition-all"
                  >
                    <i className="fas fa-volume-up"></i>
                  </button>
               </div>

               <div className="space-y-4 pt-4 border-t border-stone-50">
                  <p className="text-stone-700 leading-relaxed italic">"{selectedFiche.definition}"</p>
                  <div className="grid grid-cols-2 gap-4 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                    <div>
                       <p className="mb-1">Domaine</p>
                       <p className="text-stone-800">{selectedFiche.domaine}</p>
                    </div>
                    <div>
                       <p className="mb-1">Auteur</p>
                       <p className="text-stone-800">{selectedFiche.auteur}</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fiches;