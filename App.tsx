
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { UserRole, User, TermRecord } from './types';
import { INITIAL_TERMS } from './constants';

// Views
import Home from './views/Home';
import Fiches from './views/Fiches';
import Lexique from './views/Lexique';
import LearningPath from './views/LearningPath';
import ContributorSpace from './views/ContributorSpace';
import ModeratorSpace from './views/ModeratorSpace';
import AdminDashboard from './views/AdminDashboard';
import Login from './views/Login';
import QualificationQuiz from './views/QualificationQuiz';
import SanitaryMap from './views/SanitaryMap';
import About from './views/About';

// Components
import Mascot from './components/Mascot';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [terms, setTerms] = useState<TermRecord[]>(INITIAL_TERMS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    setCurrentUser(null);
    setIsMenuOpen(false);
  };

  const isAdmin = currentUser?.role === UserRole.ADMIN;

  const NavLinks = ({ mobile = false }) => (
    <>
      <Link to="/" onClick={() => setIsMenuOpen(false)} className={`transition-all hover:text-amber-600 ${mobile ? 'flex items-center gap-5 py-6 border-b border-stone-100 font-bold text-base' : 'py-2 font-bold'}`}>
        {mobile && <i className="fas fa-home w-5 text-amber-600"></i>} Accueil
      </Link>
      <Link to="/fiches" onClick={() => setIsMenuOpen(false)} className={`transition-all hover:text-amber-600 ${mobile ? 'flex items-center gap-5 py-6 border-b border-stone-100 font-bold text-base' : 'py-2 font-bold'}`}>
        {mobile && <i className="fas fa-file-alt w-5 text-amber-600"></i>} Fiches Royales
      </Link>
      <Link to="/lexique" onClick={() => setIsMenuOpen(false)} className={`transition-all hover:text-amber-600 ${mobile ? 'flex items-center gap-5 py-6 border-b border-stone-100 font-bold text-base' : 'py-2 font-bold'}`}>
        {mobile && <i className="fas fa-book w-5 text-amber-600"></i>} Lexique
      </Link>
      <Link to="/path" onClick={() => setIsMenuOpen(false)} className={`transition-all hover:text-amber-600 ${mobile ? 'flex items-center gap-5 py-6 border-b border-stone-100 font-bold text-base' : 'py-2 font-bold'}`}>
        {mobile && <i className="fas fa-graduation-cap w-5 text-amber-600"></i>} Apprentissage
      </Link>
      <Link to="/about" onClick={() => setIsMenuOpen(false)} className={`transition-all hover:text-amber-600 ${mobile ? 'flex items-center gap-5 py-6 border-b border-stone-100 font-bold text-base' : 'py-2 font-bold'}`}>
        {mobile && <i className="fas fa-info-circle w-5 text-amber-600"></i>} À Propos
      </Link>
      <Link to="/map" onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-2 transition-all ${mobile ? 'py-6 border-b border-stone-100 font-bold text-amber-700 text-base' : 'bg-stone-50 px-5 py-2.5 rounded-full border border-stone-200 hover:bg-white text-stone-700'}`}>
        <i className="fas fa-map-marked-alt text-amber-600"></i> {mobile ? 'Carte Sanitaire' : 'Carte'}
      </Link>
    </>
  );

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col selection:bg-amber-100 pattern-bg">
        <Mascot userRole={currentUser?.role} />
        
        {/* Header Elite Responsive */}
        <nav className="bg-white/98 border-b-4 border-[#2d1b0d] sticky top-0 z-[500] py-4 shadow-xl">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
            {/* Logo */}
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-[#2d1b0d] rounded-xl flex items-center justify-center text-amber-500 border-2 border-amber-500/30 group-hover:rotate-12 transition-transform shadow-lg">
                <i className="fas fa-shield-cat"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black font-trad text-[#2d1b0d] leading-none tracking-tighter">BOONSPHERE</span>
                <span className="text-[7px] text-amber-600 font-black uppercase tracking-[0.2em] opacity-70">Le Sanctuaire</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-[#2d1b0d]">
              <NavLinks />
              <div className="h-6 w-[1px] bg-stone-200 mx-2"></div>
              {!currentUser ? (
                <Link to="/login" className="bg-[#2d1b0d] text-white px-6 py-2.5 rounded-xl hover:bg-black transition-all shadow-md">
                  Connexion
                </Link>
              ) : (
                <div className="flex items-center gap-5">
                  {isAdmin && <Link to="/admin" title="Admin"><i className="fas fa-crown text-amber-600 text-base"></i></Link>}
                  <button onClick={handleLogout} className="text-stone-400 hover:text-red-600 transition-colors">
                    <i className="fas fa-power-off text-base"></i>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Toggle (3 lines / Bars) */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="lg:hidden w-11 h-11 bg-[#2d1b0d] text-white rounded-xl flex items-center justify-center shadow-lg active:scale-90 transition-all z-[600]"
              aria-label="Toggle Menu"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>

          {/* Simple Mobile Sidebar Drawer */}
          <div className={`lg:hidden fixed inset-0 bg-stone-900/40 backdrop-blur-[2px] z-[550] transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}></div>
          <div className={`lg:hidden fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white z-[560] shadow-2xl transition-transform duration-500 ease-in-out transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
              <div className="p-8 flex flex-col h-full overflow-y-auto">
                  <div className="mb-8 border-b border-stone-100 pb-6 flex items-center gap-4">
                    <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-amber-500">
                      <i className="fas fa-bars-staggered"></i>
                    </div>
                    <div>
                      <span className="font-trad text-xl font-black text-[#2d1b0d] block">BoonSphere</span>
                      <span className="text-[8px] font-black uppercase text-amber-600 tracking-widest">Menu Mobile</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col text-[#2d1b0d] tracking-widest uppercase">
                      <NavLinks mobile />
                  </div>

                  <div className="mt-auto pt-8">
                    {!currentUser ? (
                      <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block w-full bg-[#2d1b0d] text-white py-5 rounded-2xl text-center shadow-lg font-black uppercase text-[10px] tracking-[0.2em]">Accès Expert</Link>
                    ) : (
                      <button onClick={handleLogout} className="w-full text-red-500 py-4 font-black uppercase text-[10px] tracking-widest border border-red-50 border-stone-200 rounded-2xl">Déconnexion</button>
                    )}
                  </div>
              </div>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/fiches" element={<Fiches />} />
            <Route path="/map" element={<SanitaryMap />} />
            <Route path="/lexique" element={<Lexique />} />
            <Route path="/path" element={<LearningPath />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login onLogin={(u) => setCurrentUser(u)} />} />
            <Route path="/qualify" element={
              currentUser ? <QualificationQuiz role={currentUser.role} onComplete={() => setCurrentUser({...currentUser, isQualified: true})} /> : <Navigate to="/login" />
            } />
            <Route path="/contributor" element={
              currentUser && (isAdmin || currentUser.role === UserRole.CONTRIBUTOR) ? 
              <ContributorSpace user={currentUser} terms={terms} setTerms={setTerms} />
              : <Navigate to="/login" />
            } />
            <Route path="/moderate" element={
              currentUser && (isAdmin || currentUser.role === UserRole.MODERATOR) ? 
              <ModeratorSpace user={currentUser} terms={terms} setTerms={setTerms} /> : <Navigate to="/login" />
            } />
            <Route path="/admin" element={
              isAdmin ? <AdminDashboard terms={terms} /> : <Navigate to="/login" />
            } />
          </Routes>
        </main>

        {/* Footer Minimal */}
        <footer className="bg-[#2d1b0d] text-stone-500 py-12 px-6 border-t-8 border-amber-600">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-6">
             <p className="text-white font-trad text-2xl tracking-tighter">BoonSphere</p>
             <div className="flex flex-wrap justify-center gap-8 text-[8px] font-black uppercase tracking-[0.3em]">
                <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
                <Link to="/fiches" className="hover:text-white transition-colors">Savoirs</Link>
                <Link to="/lexique" className="hover:text-white transition-colors">Lexique</Link>
                <Link to="/path" className="hover:text-white transition-colors">Village</Link>
             </div>
             <p className="text-[9px] opacity-30 leading-relaxed font-trad">
               © 2025 BoonSphere • Patrimoine Ngiembɔɔn & Biosécurité Royale.
             </p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
