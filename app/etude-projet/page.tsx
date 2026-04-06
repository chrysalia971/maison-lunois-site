'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export default function EtudeProjet() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/xqegwjwd', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col justify-center min-h-[60vh]">
          <h1 className="font-headline text-5xl md:text-7xl tracking-[0.1em] leading-tight mb-8">
            INITIER<br/>UNE ÉTUDE
          </h1>
          <div className="w-24 h-[1px] bg-primary mb-8"></div>
          <p className="font-body text-on-surface/60 leading-relaxed max-w-sm">
            Chaque projet chez Maison LuNoÏs commence par une écoute attentive. Partagez avec nous votre vision pour une première expertise technique et esthétique.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 bg-surface-low p-8 md:p-12 shadow-[0_24px_48px_rgba(0,0,0,0.4)]">
          <form className="space-y-12" onSubmit={handleSubmit}>
            {/* Honeypot field to prevent spam */}
            <input type="text" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
            <input type="hidden" name="_next" value="/" />
            
            <div className="relative group">
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/40 mb-2 transition-colors group-focus-within:text-primary">Nom & Prénom</label>
              <input type="text" name="name" required className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary focus:outline-none transition-all py-2 text-on-surface placeholder-on-surface/20" placeholder="Jean-Baptiste Lemoine" />
            </div>
            <div className="relative group">
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/40 mb-2 transition-colors group-focus-within:text-primary">Adresse Email</label>
              <input type="email" name="email" required className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary focus:outline-none transition-all py-2 text-on-surface placeholder-on-surface/20" placeholder="votre@email.com" />
            </div>
            <div className="relative group">
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/40 mb-2 transition-colors group-focus-within:text-primary">Domaine d&apos;expertise</label>
              <select name="expertise" required defaultValue="" className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary focus:outline-none transition-all py-2 text-on-surface appearance-none cursor-pointer">
                <option value="" disabled className="bg-background">Sélectionner un domaine</option>
                <option value="ingenierie" className="bg-background">Ingénierie Minérale</option>
                <option value="surfaces" className="bg-background">Surfaces 3D & Peinture</option>
                <option value="marbrerie" className="bg-background">Marbrerie d&apos;Art</option>
                <option value="caves" className="bg-background">Caves à Vin de Prestige</option>
                <option value="autre" className="bg-background">Autre</option>
              </select>
            </div>
            <div className="relative group">
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/40 mb-2 transition-colors group-focus-within:text-primary">Note d&apos;intention</label>
              <textarea name="message" required rows={4} className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary focus:outline-none transition-all py-2 text-on-surface placeholder-on-surface/20 resize-none" placeholder="Décrivez les contours de votre projet..."></textarea>
            </div>
            <div className="pt-8">
              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="w-full bg-primary text-[#131313] rounded-full font-headline uppercase tracking-[0.2em] text-sm py-5 hover:brightness-110 transition-all duration-300 disabled:opacity-50"
              >
                {status === 'submitting' ? 'Envoi en cours...' : "Envoyer la demande d'étude"}
              </button>
              {status === 'error' && (
                <p className="text-red-400 text-xs mt-4 text-center">Une erreur est survenue. Veuillez réessayer.</p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {status === 'success' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center px-6"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface-low p-12 max-w-lg text-center flex flex-col items-center shadow-[0_24px_48px_rgba(0,0,0,0.4)]"
            >
              <h3 className="font-headline text-3xl mb-6 text-primary">Merci</h3>
              <p className="font-body text-on-surface/80 leading-relaxed mb-10">
                Votre demande a été transmise. Alex reviendra vers vous sous 48h.
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="bg-primary text-[#131313] rounded-full px-10 py-4 font-headline uppercase tracking-widest text-sm hover:brightness-110 transition-all duration-300"
              >
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
