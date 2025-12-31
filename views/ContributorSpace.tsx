
import React, { useState } from 'react';
import { User, TermRecord } from '../types';
import SpecialKeyboard from '../components/SpecialKeyboard';
import Mascot from '../components/Mascot';
import { askCulturalContext, generateTermImage } from '../services/geminiService';

interface Props {
  user: User;
  terms: TermRecord[];
  setTerms: React.Dispatch<React.SetStateAction<TermRecord[]>>;
}

const ContributorSpace: React.FC<Props> = ({ user, terms, setTerms }) => {
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingImg, setLoadingImg] = useState(false);
  const [formData, setFormData] = useState({
    termeFr: '', 
    termeNgiem: '', 
    termeEn: '',
    domaine: 'Biosécurité',
    sousDomaine: '',
    definition: '',
    contexte: '',
    synonymes: '',
    phonetique: '',
    imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=400'
  });

  const [submittedCount, setSubmittedCount] = useState(0);

  const checkSemantic = async () => {
    if (!formData.termeNgiem) return;
    setLoadingAi(true);
    try {
      const result = await askCulturalContext(`Vérification sémantique : Est-ce que le terme Ngiembɔɔn "${formData.termeNgiem}" est approprié pour désigner "${formData.termeFr}" dans un contexte vétérinaire ?`);
      alert(result);
    } catch (e) {
      alert("L'Oracle est temporairement indisponible.");
    }
    setLoadingAi(false);
  };

  const handleGenImage = async () => {
    if (!formData.termeFr) return;
    setLoadingImg(true);
    const url = await generateTermImage(formData.termeFr);
    if (url) {
      setFormData(prev => ({ ...prev, imageUrl: url }));
    }
    setLoadingImg(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.termeFr || !formData.termeNgiem || !formData.definition) {
      alert("Veuillez remplir les champs sacrés (Français, Ngiembɔɔn et Définition).");
      return;
    }

    const newTerm: TermRecord = {
      id: Date.now().toString(),
      ...formData,
      auteur: user.name,
      dateCreation: new Date().toISOString().split('T')[0],
      statut: 'en_attente',
      idFiche: `ISTICMEM25-${user.name.substring(0,3).toUpperCase()}-T${terms.length + 1}`,
      phonetique: formData.phonetique || formData.termeNgiem
    };

    setTerms(prev => [...prev, newTerm]);
    setSubmittedCount(c => c + 1);
    setFormData({
      termeFr: '', termeNgiem: '', termeEn: '', 
      domaine: 'Biosécurité', sousDomaine: '',
      definition: '', contexte: '', synonymes: '', phonetique: '',
      imageUrl: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=400'
    });
    
    alert("Votre contribution a été envoyée au Conseil des Modérateurs !");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-32 animate-fade-in px-4">
      <Mascot userRole={user.role} contextMessage={submittedCount > 0 ? `Félicitations Carol ! Tu as déjà enrichi le savoir de ${submittedCount} termes aujourd'hui.` : undefined} />
      
      <div className="lg:col-span-8 space-y-8">
        <header className="bg-white p-8 sm:p-12 rounded-[3rem] sm:rounded-[4rem] shadow-xl border-l-[16px] border-[#d4a373] flex justify-between items-center">
           <div>
              <h2 className="text-3xl sm:text-4xl font-black font-traditional text-[#2d1b0d]">Atelier de l'Auteur</h2>
              <p className="text-[#8b4513] font-black uppercase tracking-[0.3em] text-[9px] sm:text-[10px] mt-2">Signature : {user.name}</p>
           </div>
           <div className="w-16 h-16 bg-[#fcf6e5] rounded-2xl flex items-center justify-center text-[#d4a373] text-2xl shadow-inner border border-[#d4a373]/20">
              <i className="fas fa-pen-nib"></i>
           </div>
        </header>

        <form onSubmit={handleSubmit} className="bg-white p-8 sm:p-12 rounded-[3rem] sm:rounded-[4rem] shadow-2xl space-y-10 border border-stone-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Français <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                required
                value={formData.termeFr}
                onChange={e => setFormData({...formData, termeFr: e.target.value})}
                className="w-full px-8 py-5 rounded-2xl bg-stone-50 border-4 border-stone-100 focus:border-[#d4a373] outline-none font-bold text-stone-700 transition-all" 
                placeholder="Ex: Biosécurité" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Ngiembɔɔn <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                required
                value={formData.termeNgiem}
                onChange={e => setFormData({...formData, termeNgiem: e.target.value})}
                className="w-full px-8 py-5 rounded-2xl bg-[#fcf6e5] border-4 border-[#d4a373] outline-none font-black text-[#8b4513] shadow-inner" 
                placeholder="Transcription" 
              />
            </div>
          </div>

          <div className="bg-stone-50 p-6 rounded-3xl border-4 border-dashed border-stone-200">
             <p className="text-[9px] font-bold text-stone-400 uppercase mb-4 text-center tracking-widest">Clavier Spécial Sagesse</p>
             <SpecialKeyboard onCharClick={(c) => setFormData({...formData, termeNgiem: formData.termeNgiem + c})} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Anglais</label>
              <input type="text" value={formData.termeEn} onChange={e => setFormData({...formData, termeEn: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-stone-50 border-2 border-stone-100 focus:border-[#d4a373] outline-none font-medium text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Domaine</label>
              <select value={formData.domaine} onChange={e => setFormData({...formData, domaine: e.target.value})} className="w-full px-6 py-4 rounded-xl bg-stone-50 border-2 border-stone-100 focus:border-[#d4a373] outline-none font-bold text-sm">
                <option>Biosécurité</option>
                <option>Pathologie</option>
                <option>Communication</option>
                <option>Culture</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Illustration</label>
              <div className="flex gap-2">
                <button 
                  type="button" 
                  onClick={handleGenImage}
                  disabled={loadingImg || !formData.termeFr}
                  className="flex-grow bg-white border-2 border-[#d4a373] text-[#d4a373] py-4 rounded-xl font-black uppercase text-[9px] hover:bg-[#d4a373] hover:text-white transition-all disabled:opacity-50"
                >
                  {loadingImg ? <i className="fas fa-spinner fa-spin mr-2"></i> : <i className="fas fa-magic mr-2"></i>}
                  Générer Image IA
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase text-stone-400 ml-4">Définition Technique <span className="text-red-500">*</span></label>
              <button type="button" onClick={checkSemantic} className="text-[10px] font-black text-[#d4a373] hover:text-[#8b4513] flex items-center gap-2 transition-colors">
                {loadingAi ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-microscope"></i>} Analyser avec l'Oracle
              </button>
            </div>
            <textarea 
              rows={4} 
              required
              value={formData.definition}
              onChange={e => setFormData({...formData, definition: e.target.value})}
              className="w-full px-8 py-6 rounded-3xl bg-stone-50 border-4 border-stone-100 focus:border-[#d4a373] outline-none italic text-stone-700" 
              placeholder="Expliquez le terme avec précision technique..." 
            />
          </div>

          <div className="relative rounded-[2.5rem] overflow-hidden h-48 border-4 border-stone-100 mb-6">
             <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Prévisualisation" />
             <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <span className="text-white text-[10px] font-black uppercase tracking-widest">Image de la Fiche</span>
             </div>
          </div>

          <button type="submit" className="w-full py-8 rounded-[3rem] bg-[#2d1b0d] text-white font-black uppercase tracking-[0.4em] shadow-2xl hover:bg-[#8b4513] hover:-translate-y-1 active:scale-95 transition-all text-sm sm:text-base">
             Soumettre au Conseil des Sages
          </button>
        </form>
      </div>

      <div className="lg:col-span-4 space-y-8">
        <div className="bg-[#2d1b0d] text-white p-10 rounded-[3rem] sm:rounded-[4rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl group-hover:rotate-12 transition-transform">
             <i className="fas fa-chart-line"></i>
          </div>
          <h3 className="text-2xl font-black font-traditional text-[#d4a373] mb-8 relative z-10">Impact Personnel</h3>
          <div className="space-y-8 relative z-10">
            <StatRow label="Fiches en attente" value={terms.filter(t => t.statut === 'en_attente').length} />
            <StatRow label="Fiches validées" value={terms.filter(t => t.statut === 'valide' && t.auteur === user.name).length} />
            <div className="pt-6 border-t border-white/10">
               <div className="flex justify-between items-end mb-2">
                  <span className="text-[9px] font-bold uppercase opacity-50">Rang d'Initié</span>
                  <span className="text-amber-400 font-black">Expert Senior</span>
               </div>
               <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 w-[85%]"></div>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-stone-100">
           <h4 className="text-[10px] font-black uppercase text-stone-400 mb-6 tracking-widest">Conseil du Jour</h4>
           <div className="p-6 bg-[#fcf6e5] rounded-3xl border-l-8 border-[#d4a373] italic text-stone-600 text-sm">
             "Chaque terme Ngiembɔɔn bien défini est un rempart contre l'ignorance qui propage la PPA."
           </div>
        </div>
      </div>
    </div>
  );
};

const StatRow = ({ label, value }: { label: string, value: number }) => (
  <div className="flex justify-between items-center border-b border-white/10 pb-4">
    <span className="text-[10px] font-bold uppercase opacity-60 tracking-widest">{label}</span>
    <span className="text-3xl font-black text-[#fcf6e5]">{value}</span>
  </div>
);

export default ContributorSpace;
