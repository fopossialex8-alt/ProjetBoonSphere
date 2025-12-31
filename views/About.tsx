
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 sm:py-24 animate-fade-in space-y-20">
      
      {/* Header Section */}
      <header className="text-center space-y-6">
        <h1 className="text-4xl sm:text-6xl font-black font-trad text-[#2d1b0d]">
          Les Gardiens du <span className="text-amber-600">Savoir</span>
        </h1>
        <div className="h-1.5 w-24 bg-amber-500 mx-auto rounded-full"></div>
        <p className="text-stone-500 max-w-2xl mx-auto italic text-lg sm:text-xl">
          Découvrez les esprits derrière BoonSphere, une alliance entre tradition Ngiembɔɔn et innovation technologique.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Project Carrier Section */}
        <div className="card-clean p-8 sm:p-12 space-y-8 border-t-8 border-amber-600 shadow-xl hover:shadow-2xl transition-all">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-40 h-40 bg-stone-100 rounded-[3rem] overflow-hidden border-4 border-amber-100 shadow-xl relative group">
              <img 
                src="carol_douanla.jpg" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Carol Douanla"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400";
                }}
              />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-black font-trad text-[#2d1b0d]">Carol Douanla</h2>
              <p className="text-amber-600 font-black uppercase tracking-[0.2em] text-[10px]">Porteuse de Projet & Experte</p>
            </div>

            <p className="text-stone-600 leading-relaxed text-sm">
              Passionnée par la préservation des langues locales et la santé animale, Carol est l'âme de BoonSphere. Son expertise en communication sanitaire guide la structure pédagogique du sanctuaire.
            </p>

            <div className="pt-6 border-t border-stone-100 w-full">
              <a 
                href="mailto:douanlacarol3@gmail.com" 
                className="inline-flex items-center gap-3 text-[#2d1b0d] font-bold hover:text-amber-600 transition-colors"
              >
                <i className="fas fa-envelope text-amber-500"></i>
                douanlacarol3@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Developer Section */}
        <div className="card-clean p-8 sm:p-12 space-y-8 border-t-8 border-[#2d1b0d] shadow-xl hover:shadow-2xl transition-all">
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-40 h-40 bg-stone-100 rounded-[3rem] overflow-hidden border-4 border-stone-200 shadow-xl relative group">
              <img 
                src="Alex.jpg" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                alt="Fopossi Alex"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=400";
                }}
              />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-black font-trad text-[#2d1b0d]">Fopossi Alex</h2>
              <p className="text-amber-600 font-black uppercase tracking-[0.2em] text-[10px]">Développeur Web & Mobile</p>
            </div>

            <p className="text-stone-600 leading-relaxed text-sm">
              Architecte numérique de la plateforme, Alex transforme les concepts linguistiques en expériences immersives. Son expertise technique assure la fluidité et la robustesse de l'IA BoonSphere.
            </p>

            <div className="pt-6 border-t border-stone-100 w-full">
              <a 
                href="mailto:fopossi.paul@saintjeaningeneur.org" 
                className="inline-flex items-center gap-3 text-[#2d1b0d] font-bold hover:text-amber-600 transition-colors"
              >
                <i className="fas fa-paper-plane text-amber-500"></i>
                fopossi.paul@saintjeaningeneur.org
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Mission Section */}
      <section className="bg-[#2d1b0d] text-white p-12 sm:p-20 rounded-[4rem] text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 p-10 opacity-5 text-9xl">
          <i className="fas fa-quote-left"></i>
        </div>
        <h3 className="text-2xl sm:text-4xl font-trad text-amber-500 relative z-10">Notre Mission Commune</h3>
        <p className="text-stone-300 max-w-3xl mx-auto text-lg leading-relaxed relative z-10">
          "BoonSphere est né de la volonté de fusionner le savoir ancestral Ngiembɔɔn avec les outils du futur pour créer un rempart contre les crises sanitaires. Notre objectif est de rendre le savoir accessible, oral et éternel."
        </p>
      </section>

    </div>
  );
};

export default About;
