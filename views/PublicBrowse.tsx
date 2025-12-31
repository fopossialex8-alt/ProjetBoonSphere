
import React, { useState, useMemo } from 'react';
import { TermRecord } from '../types';
import TermCard from '../components/TermCard';

interface Props {
  terms: TermRecord[];
}

const PublicBrowse: React.FC<Props> = ({ terms }) => {
  const [search, setSearch] = useState('');
  const [viewType, setViewType] = useState<'fiches' | 'lexique'>('fiches');
  const [domainFilter, setDomainFilter] = useState('Tous');

  // Filter terms using valid properties from TermRecord interface (statut, domaine, termeFr, etc.)
  const filteredTerms = useMemo(() => {
    return terms.filter(t => 
      t.statut === 'valide' &&
      (domainFilter === 'Tous' || t.domaine === domainFilter) &&
      (t.termeFr.toLowerCase().includes(search.toLowerCase()) || 
       t.termeNgiem.toLowerCase().includes(search.toLowerCase()) ||
       t.phonetique.toLowerCase().includes(search.toLowerCase()))
    );
  }, [terms, search, domainFilter]);

  const domains = ['Tous', ...new Set(terms.filter(t => t.statut === 'valide').map(t => t.domaine))];

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <section className="text-center py-20 px-6 bg-stone-900 text-white rounded-[3rem] shadow-2xl overflow-hidden relative border-b-8 border-red-700">
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/african-cane.png')]"></div>
        <div className="relative z-10">
          <span className="inline-block bg-red-600 text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1 rounded-full mb-4 shadow-lg border border-red-500 animate-pulse">
            Vigilance Peste Porcine Africaine
          </span>
          <h1 className="text-5xl md:text-7xl font-bold font-traditional mb-6 leading-tight">
            Base Terminologique <br/> <span className="text-amber-500">BoonSphere</span>
          </h1>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg mb-10 leading-relaxed font-light">
            Découvrez les 19 fiches essentielles et le lexique complet de la biosécurité en <span className="text-amber-400 font-bold italic">Ngiembɔɔn</span> pour protéger notre héritage rural.
          </p>
          
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
            <div className="relative flex-grow">
              <input 
                type="text"
                placeholder="Ex: Biosécurité, Symptôme, Ngiembɔɔn..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-8 py-5 rounded-2xl text-stone-900 shadow-2xl focus:ring-4 focus:ring-amber-500/50 outline-none text-lg border-b-4 border-stone-300"
              />
              <i className="fas fa-search absolute right-6 top-1/2 -translate-y-1/2 text-stone-400 text-xl"></i>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div className="flex bg-white p-2 rounded-2xl shadow-xl border border-stone-200">
            <button 
              onClick={() => setViewType('fiches')}
              className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${viewType === 'fiches' ? 'bg-red-700 text-white shadow-lg' : 'text-stone-400 hover:bg-stone-50'}`}
            >
              <i className="fas fa-file-alt"></i> Les 19 Fiches
            </button>
            <button 
              onClick={() => setViewType('lexique')}
              className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${viewType === 'lexique' ? 'bg-amber-600 text-white shadow-lg' : 'text-stone-400 hover:bg-stone-50'}`}
            >
              <i className="fas fa-book-alphabet"></i> Le Lexique
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto">
            {domains.map(d => (
              <button
                key={d}
                onClick={() => setDomainFilter(d)}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap border-2 ${domainFilter === d ? 'bg-stone-800 text-white border-stone-800 shadow-lg' : 'bg-white text-stone-500 hover:bg-stone-100 border-stone-200'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {filteredTerms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredTerms.map(term => (
              <TermCard key={term.id} term={term} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border-4 border-dashed border-stone-100 shadow-inner">
            <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-search-minus text-4xl text-stone-200"></i>
            </div>
            <h3 className="text-2xl font-bold text-stone-300">Aucun résultat trouvé</h3>
            <p className="text-stone-400">Essayez un autre mot-clé ou changez de catégorie.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default PublicBrowse;
