
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole, User } from '../types';

interface Props {
  onLogin: (user: User) => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [activePortal, setActivePortal] = useState<'admin' | 'staff'>('staff');
  const [targetRole, setTargetRole] = useState<UserRole>(UserRole.CONTRIBUTOR);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Admin Alex Fopossi
    if (activePortal === 'admin') {
      if (email === 'fopossialex8@gmail.com' && password === 'Alex0257@') {
        const user: User = { id: 'adm-01', name: 'Alex Fopossi', email, role: UserRole.ADMIN, isQualified: true, score: 1000, cauris: 500, level: 10, completedStages: [] };
        onLogin(user);
        navigate('/admin'); 
        return;
      }
    } else {
      // Carol Douanla - Autorisée en tant que Auteur (CONTRIBUTOR) ou Sage (MODERATOR)
      if (email === 'douanlacarol3@gmail.com' && password === 'Ema') {
        const user: User = { 
          id: 'staff-01', 
          name: 'Carol Douanla', 
          email, 
          role: targetRole, // Utilise le rôle sélectionné dans l'interface
          isQualified: true, 
          score: 500, 
          cauris: 250, 
          level: 5, 
          completedStages: [] 
        };
        onLogin(user);
        
        if (targetRole === UserRole.CONTRIBUTOR) {
          navigate('/contributor');
        } else {
          navigate('/moderate');
        }
        return;
      }

      // Modérateur Test (Fallback)
      if (targetRole === UserRole.MODERATOR && email === 'moderateur@boonsphere.com' && password === 'Sage2025') {
        const user: User = { id: 'staff-02', name: 'Papa Njiembɔɔn', email, role: UserRole.MODERATOR, isQualified: true, score: 800, cauris: 400, level: 8, completedStages: [] };
        onLogin(user);
        navigate('/moderate'); 
        return;
      }
    }
    setError('L\'Oracle ne reconnaît pas ces secrets pour ce rang.');
  };

  return (
    <div className="max-w-md mx-auto mt-10 sm:mt-20 p-2 bg-[#2d1b0d] rounded-[3rem] shadow-2xl border-2 border-[#d4a373]">
      <div className="bg-[#fcf6e5] rounded-[2.8rem] p-8 sm:p-12">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-[#2d1b0d] rounded-2xl mx-auto flex items-center justify-center text-[#d4a373] mb-6 shadow-xl border border-[#d4a373]/20">
             <i className="fas fa-key text-3xl"></i>
          </div>
          <h2 className="text-2xl font-black font-traditional text-[#2d1b0d] uppercase tracking-tighter leading-none">Portail de l'Initié</h2>
          <p className="text-[9px] font-black text-[#8b4513] uppercase tracking-[0.4em] mt-3 opacity-60">Identification du Gardien</p>
        </div>

        <div className="flex bg-stone-200/50 p-1.5 rounded-2xl mb-8">
          <button onClick={() => setActivePortal('staff')} className={`flex-1 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${activePortal === 'staff' ? 'bg-[#d4a373] text-white shadow-md' : 'text-stone-500'}`}>Staff</button>
          <button onClick={() => setActivePortal('admin')} className={`flex-1 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${activePortal === 'admin' ? 'bg-[#2d1b0d] text-white shadow-md' : 'text-stone-500'}`}>Admin</button>
        </div>

        {activePortal === 'staff' && (
          <div className="flex gap-2 mb-8 animate-fade-in">
            <button 
              onClick={() => setTargetRole(UserRole.CONTRIBUTOR)} 
              className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase border-2 transition-all flex items-center justify-center gap-2 ${targetRole === UserRole.CONTRIBUTOR ? 'bg-white border-[#d4a373] text-[#d4a373] shadow-lg scale-105' : 'border-stone-100 text-stone-300'}`}
            >
              <i className="fas fa-pen-nib"></i> Auteur
            </button>
            <button 
              onClick={() => setTargetRole(UserRole.MODERATOR)} 
              className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase border-2 transition-all flex items-center justify-center gap-2 ${targetRole === UserRole.MODERATOR ? 'bg-white border-[#8b4513] text-[#8b4513] shadow-lg scale-105' : 'border-stone-100 text-stone-300'}`}
            >
              <i className="fas fa-gavel"></i> Sage
            </button>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-stone-400 ml-4">Email de l'expert</label>
            <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-stone-100 focus:border-[#d4a373] outline-none font-bold text-sm shadow-inner" placeholder="votre@email.com" />
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-stone-400 ml-4">Clé Sacrée</label>
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-stone-100 focus:border-[#d4a373] outline-none font-bold text-sm shadow-inner" placeholder="••••••••" />
          </div>
          {error && <div className="text-red-600 font-bold text-center text-[10px] py-2 animate-pulse">{error}</div>}
          <button type="submit" className="w-full py-5 rounded-2xl bg-[#2d1b0d] text-white font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-[#8b4513] transition-all transform active:scale-95">S'identifier</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
