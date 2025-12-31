
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { INITIAL_TERMS, CAMEROON_ALPHABET } from '../constants';
import AutocompleteSearch from '../components/AutocompleteSearch';
import { TermRecord } from '../types';
import { playCameroonianAudio } from '../services/geminiService';

const Lexique: React.FC = () => {
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const s = params.get('search');
    if (s) setSearch(s);
  }, [location.search]);

  const filtered = INITIAL_TERMS.filter(t => 
    t.termeFr.toLowerCase().includes(search.toLowerCase()) || 
    t.termeNgiem.toLowerCase().includes(search.toLowerCase()) ||
    (t.termeEn && t.termeEn.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSelect = (term: TermRecord) => {
    setSearch(term.termeFr);
  };

  const handlePlayAudio = async (id: string, text: string) => {
    setPlayingId(id);
    await playCameroonianAudio(text);
    setPlayingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-32 animate-fade-in px-4">
      <header className="text-center py-16 sm:py-24 bg-white rounded-[3rem] sm:rounded-[6rem] shadow-2xl border-t-[10px] border-[#d4a373] relative overflow-hidden">
        <h2 className="text-4xl sm:text-7xl font-black font-traditional text-[#2d1b0d] tracking-tighter relative z-10">Trésor du Verbe</h2>
        <p className="text-stone-400 mt-4 text-sm sm:text-2xl font-traditional italic relative z-10">Français • Ngiembɔɔn • Anglais</p>
        
        {/* Affichage de l'alphabet pour les utilisateurs */}
        <div className="mt-8 relative z-10 px-6 max-w-4xl mx-auto">
          <p className="text-[10px] font-black uppercase text-amber-600 tracking-[0.3em] mb-4">L'Alphabet Ngiembɔɔn (36 Caractères)</p>
          <div className="flex flex-wrap justify-center gap-2 bg-stone-50 p-6 rounded-[2rem] border border-stone-100 shadow-inner">
            {CAMEROON_ALPHABET.map((char, idx) => (
              <span key={idx} className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-white border border-stone-200 rounded-lg font-black text-[#2d1b0d] text-sm shadow-sm hover:border-amber-400 hover:text-amber-600 transition-colors cursor-default">
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 px-4 sm:px-24 flex flex-col lg:flex-row gap-6 justify-center relative z-10">
          <div className="w-full max-w-2xl mx-auto">
            <AutocompleteSearch 
              placeholder="Rechercher un mot sacré..." 
              onSelect={handleSelect}
              inputClassName="w-full px-8 py-5 sm:py-7 rounded-[2rem] sm:rounded-[3rem] bg-stone-50 border-4 border-stone-100 focus:border-[#d4a373] outline-none text-base sm:text-xl transition-all shadow-inner font-bold"
            />
          </div>
        </div>

        <div className="absolute top-0 right-0 p-10 opacity-5 text-[15rem] pointer-events-none rotate-12">
           <i className="fas fa-book-open"></i>
        </div>
      </header>

      <div className="bg-white rounded-[2.5rem] sm:rounded-[4rem] shadow-2xl overflow-hidden border border-[#d4a373]/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#2d1b0d] text-[#fcf6e5]">
                <th className="p-6 sm:p-12 font-traditional uppercase tracking-widest text-[9px] sm:text-xs">Français</th>
                <th className="p-6 sm:p-12 font-traditional uppercase tracking-widest text-[9px] sm:text-xs">Ngiembɔɔn</th>
                <th className="p-6 sm:p-12 font-traditional uppercase tracking-widest text-[9px] sm:text-xs hidden md:table-cell">Domaine</th>
                <th className="p-6 sm:p-12 font-traditional uppercase tracking-widest text-[9px] sm:text-xs text-center">Audio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((term) => (
                <tr key={term.id} className={`hover:bg-[#fcf6e5] transition-colors group ${search && term.termeFr.toLowerCase() === search.toLowerCase() ? 'bg-amber-50' : ''}`}>
                  <td className="p-6 sm:p-12">
                     <p className="font-black text-[#2d1b0d] text-base sm:text-2xl">{term.termeFr}</p>
                     <p className="text-stone-400 text-[10px] mt-1 italic uppercase tracking-widest font-bold">EN: {term.termeEn}</p>
                  </td>
                  <td className="p-6 sm:p-12">
                     <p className="text-[#8b4513] font-black italic text-lg sm:text-4xl font-traditional tracking-tight">{term.termeNgiem}</p>
                     <p className="text-[10px] sm:text-xs text-[#d4a373] font-black uppercase tracking-widest mt-2">{term.phonetique}</p>
                  </td>
                  <td className="p-6 sm:p-12 hidden md:table-cell">
                    <span className="px-5 py-2 rounded-full bg-stone-100 text-stone-500 text-[10px] font-black uppercase tracking-widest border border-stone-200">
                      {term.domaine}
                    </span>
                  </td>
                  <td className="p-6 sm:p-12 text-center">
                    <button 
                      onClick={() => handlePlayAudio(term.id, term.termeFr)}
                      disabled={playingId === term.id}
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all shadow-md mx-auto ${playingId === term.id ? 'bg-stone-100 text-stone-300' : 'bg-amber-100 text-amber-700 hover:bg-amber-600 hover:text-white active:scale-90'}`}
                    >
                      <i className={`fas ${playingId === term.id ? 'fa-spinner fa-spin' : 'fa-volume-up'} text-lg sm:text-xl`}></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-32 text-center opacity-30">
            <i className="fas fa-wind text-8xl mb-8 text-stone-200"></i>
            <p className="text-2xl font-black font-traditional">Le vent ne porte aucun mot...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lexique;
