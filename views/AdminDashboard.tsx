
import React from 'react';
import { TermRecord } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface Props {
  terms: TermRecord[];
}

const AdminDashboard: React.FC<Props> = ({ terms }) => {
  const stats = [
    { name: 'Base Totale', value: terms.length, icon: 'fa-book-atlas', color: 'bg-stone-800' },
    { name: 'Fiches Validées', value: terms.filter(t => t.statut === 'valide').length, icon: 'fa-check-circle', color: 'bg-green-700' },
    { name: 'En Attente', value: terms.filter(t => t.statut === 'en_attente').length, icon: 'fa-hourglass-half', color: 'bg-amber-600' },
    { name: 'Experts Actifs', value: 2, icon: 'fa-user-tie', color: 'bg-blue-800' },
  ];

  const domainData = Object.entries(
    terms.reduce((acc: any, t) => {
      acc[t.domaine] = (acc[t.domaine] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const COLORS = ['#2d1b0d', '#8b4513', '#d4a373', '#fcf6e5', '#5a3d2b'];

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6 bg-white p-12 rounded-[3.5rem] shadow-2xl border-b-8 border-[#2d1b0d]">
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-[#2d1b0d] rounded-full flex items-center justify-center text-[#d4a373] text-4xl shadow-xl">
              <i className="fas fa-crown"></i>
           </div>
           <div>
              <h2 className="text-4xl font-bold font-traditional text-[#2d1b0d]">Console de Haute Surveillance</h2>
              <p className="text-[#8b4513] font-bold uppercase tracking-widest text-[10px] mt-1">Accès Total • Alex Fopossi</p>
           </div>
        </div>
        <div className="flex gap-4">
           <button className="bg-stone-100 text-stone-600 px-8 py-3 rounded-2xl font-bold text-xs uppercase hover:bg-stone-200 transition-all border border-stone-200">
              <i className="fas fa-history mr-2"></i> Logs
           </button>
           <button className="bg-[#8b4513] text-white px-8 py-3 rounded-2xl font-bold text-xs uppercase shadow-lg hover:bg-[#2d1b0d] transition-all">
              <i className="fas fa-file-medical mr-2"></i> Rapport Global
           </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-10 rounded-[3rem] shadow-2xl border-l-8 border-[#d4a373] flex flex-col justify-center items-center text-center group hover:scale-105 transition-all">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-xl mb-6 ${stat.color} group-hover:rotate-6 transition-transform`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{stat.name}</p>
            <p className="text-5xl font-bold text-[#2d1b0d] font-traditional">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-stone-50">
          <h3 className="text-2xl font-bold mb-8 font-traditional text-[#2d1b0d] flex items-center gap-3">
             <i className="fas fa-chart-pie text-[#d4a373]"></i> Répartition des Domaines
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={domainData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {domainData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{borderRadius: '20px', border: 'none', background: '#2d1b0d', color: '#fff'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
             {domainData.map((d, i) => (
               <div key={i} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                 <span className="text-[10px] font-bold text-stone-500 uppercase">{d.name}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-stone-50">
          <h3 className="text-2xl font-bold mb-8 font-traditional text-[#2d1b0d] flex items-center gap-3">
             <i className="fas fa-users-cog text-[#d4a373]"></i> Gestion de l'Équipe
          </h3>
          <div className="space-y-6">
            {[
              { name: 'Alex Fopossi', role: 'Administrateur', status: 'En ligne', color: 'bg-green-500' },
              { name: 'Carol Douanla', role: 'Modératrice / Experte', status: 'Inactif', color: 'bg-stone-300' }
            ].map((u, idx) => (
              <div key={idx} className="flex items-center justify-between p-6 bg-stone-50 rounded-3xl border border-stone-100 hover:shadow-lg transition-all group">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border-4 border-[#d4a373] text-[#8b4513] text-xl font-bold shadow-inner group-hover:scale-110 transition-transform">
                     {u.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-[#2d1b0d] text-lg">{u.name}</p>
                    <p className="text-[10px] text-[#8b4513] font-bold uppercase tracking-widest">{u.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   <div className={`w-2 h-2 rounded-full ${u.color}`}></div>
                   <span className="text-[10px] font-bold text-stone-400 uppercase">{u.status}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-5 rounded-3xl border-2 border-dashed border-stone-200 text-stone-400 font-bold uppercase tracking-widest text-xs hover:border-[#d4a373] hover:text-[#d4a373] transition-all">
             Inviter un nouvel expert
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
