
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchLatestSanitaryNews, playCameroonianAudio } from '../services/geminiService';
import AutocompleteSearch from '../components/AutocompleteSearch';
import { TermRecord } from '../types';

const Home: React.FC = () => {
  const [news, setNews] = useState<{text: string, sources: any[]} | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const navigate = useNavigate();

  useEffect(() => {
    window.addEventListener('online', () => setIsOffline(false));
    window.addEventListener('offline', () => setIsOffline(true));
    fetchLatestSanitaryNews().then(setNews);
  }, []);

  const handleSelectSuggestion = (term: TermRecord) => {
    navigate(`/lexique?search=${encodeURIComponent(term.termeFr)}`);
  };

  return (
    <div className="pb-20 space-y-10 animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[60vh] sm:h-[65vh] flex items-center justify-center bg-stone-900 text-white overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=1600" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-1000 hover:scale-105"
          alt="Élevage Porcin Cameroun"
          loading="eager"
        />
        <div className="relative z-10 text-center px-6 max-w-4xl space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-8xl font-black font-trad tracking-tight leading-none drop-shadow-2xl">
              BoonSphere
            </h1>
            <p className="text-base sm:text-2xl font-medium opacity-90 max-w-xl mx-auto italic drop-shadow-md">
              "Le savoir est le bouclier de notre élevage."
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <AutocompleteSearch 
              placeholder="Rechercher un savoir sacré..." 
              onSelect={handleSelectSuggestion}
              inputClassName="w-full px-8 py-4 sm:py-5 rounded-[2rem] bg-white/10 backdrop-blur-md border-2 border-white/20 text-white placeholder:text-white/60 focus:bg-white focus:text-stone-900 focus:placeholder:text-stone-400 outline-none shadow-2xl transition-all font-bold text-sm"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/fiches" className="btn-primary flex items-center justify-center gap-3 shadow-xl hover:-translate-y-1 transition-all">
               Fiches Techniques <i className="fas fa-chevron-right text-[10px]"></i>
            </Link>
            <Link to="/lexique" className="btn-secondary flex items-center justify-center gap-3 shadow-lg hover:-translate-y-1 transition-all">
               Glossaire Royal
            </Link>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <main className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* News Card */}
        <div className="card-clean p-8 sm:p-10 flex flex-col justify-center space-y-6 shadow-sm hover:shadow-xl transition-all">
           <div className="flex items-center gap-3 text-stone-400">
              <i className="fas fa-bullhorn text-amber-600"></i>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Actualités Sanitaires</span>
           </div>
           <p className="text-xl sm:text-2xl font-trad text-stone-800 leading-snug">
              {news ? news.text : "L'Oracle interroge les vents du village..."}
           </p>
           {news?.sources && news.sources.length > 0 && (
             <div className="flex flex-wrap gap-2 pt-2">
                {news.sources.map((s, i) => (
                  <a key={i} href={s.web?.uri} target="_blank" rel="noreferrer" className="text-[8px] bg-stone-100 px-3 py-1.5 rounded-full text-stone-500 font-bold hover:bg-amber-100 transition-all">
                    Source {i + 1}
                  </a>
                ))}
             </div>
           )}
        </div>

        {/* Oracle Audio Card */}
        <div className="card-clean p-8 sm:p-10 bg-stone-900 text-white flex flex-col justify-between group overflow-hidden relative shadow-2xl min-h-[250px] sm:min-h-[280px]">
           <div className="relative z-10">
              <h3 className="text-2xl font-trad text-amber-500 mb-2">L'Oracle Nshʉ̀</h3>
              <p className="text-sm opacity-60 italic">Écoutez la sagesse en langue Ngiembɔɔn.</p>
           </div>
           <button 
             onClick={() => playCameroonianAudio("Bienvenue. Protégez vos porcs pour protéger votre famille.")}
             className="relative z-10 w-full mt-6 bg-amber-500 text-stone-900 py-4 sm:py-5 rounded-2xl font-black uppercase text-[10px] flex items-center justify-center gap-4 hover:bg-white hover:scale-[1.02] transition-all shadow-lg"
           >
             <i className="fas fa-play text-xs"></i> Lancer l'Audio Sacré
           </button>
           <div className="absolute top-0 right-0 p-10 opacity-5 text-9xl">
             <i className="fas fa-volume-up"></i>
           </div>
        </div>

        {/* Quick Links Card */}
        <div className="card-clean p-6 sm:p-8 grid grid-cols-2 gap-4 sm:gap-6 shadow-sm">
           <Link to="/map" className="flex flex-col items-center justify-center p-6 sm:p-8 bg-stone-50 rounded-[1.5rem] sm:rounded-[2rem] gap-4 hover:bg-amber-50 hover:border-amber-200 border border-transparent transition-all group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <i className="fas fa-map-marked-alt text-amber-600 text-xl sm:text-2xl"></i>
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-stone-600 text-center">Carte Live</span>
           </Link>
           <Link to="/path" className="flex flex-col items-center justify-center p-6 sm:p-8 bg-stone-50 rounded-[1.5rem] sm:rounded-[2rem] gap-4 hover:bg-amber-50 hover:border-amber-200 border border-transparent transition-all group">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                <i className="fas fa-graduation-cap text-amber-600 text-xl sm:text-2xl"></i>
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-stone-600 text-center">Savoirs</span>
           </Link>
        </div>

        {/* Photo Section - Corrected Image (Élevage traditionnel) */}
        <div className="card-clean overflow-hidden h-full min-h-[300px] shadow-sm relative group bg-stone-100 border-2 border-stone-50">
           <img 
            src="https://images.unsplash.com/photo-1545468841-830f4728d11c?auto=format&fit=crop&q=80&w=800" 
            className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
            alt="Élevage traditionnel au village"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&q=80&w=800';
            }}
           />
           <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
           <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-stone-900/80 to-transparent">
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.2em]">Sanctuaire de l'Héritage</p>
              <p className="text-white text-xs font-bold italic mt-1 font-trad tracking-tight">Respect de la tradition, force de la prévention.</p>
           </div>
        </div>
      </main>

      {/* Offline Status */}
      {isOffline && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl z-[1000] animate-pulse">
           Mode Hors-Ligne • Savoir local actif
        </div>
      )}
    </div>
  );
};

export default Home;
