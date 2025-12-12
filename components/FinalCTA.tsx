import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  const [url, setUrl] = useState('');

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-24 px-4 sm:px-6 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#f36e46,transparent_45%),radial-gradient(circle_at_70%_40%,#7c3aed,transparent_42%)] opacity-70" />
      <div className="max-w-5xl mx-auto relative z-10 text-center space-y-6">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sm font-semibold">
          Rejoignez +1,200 créateurs
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          Prêt à dominer votre <br className="hidden sm:block" /> niche dès aujourd&apos;hui ?
        </h2>
        <p className="text-lg text-white/80 max-w-3xl mx-auto">
          Arrêtez de poster dans le vide. Laissez l&apos;IA construire la stratégie qui transformera votre audience en clients.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-3xl mx-auto">
          <div className="w-full sm:flex-1 bg-black/30 border border-white/10 text-white rounded-full px-5 py-3 flex items-center shadow-lg shadow-black/20">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="votre-produit.com"
              className="w-full bg-transparent outline-none placeholder:text-white/60 text-sm"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-brand-orange-deep text-white font-semibold shadow-lg shadow-brand-orange-soft/30 hover:opacity-90 transition">
            Générer
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-white/70">
          Essai gratuit sans carte bancaire • Annulable à tout moment
        </p>
      </div>
    </section>
  );
};

