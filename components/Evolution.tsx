import React from 'react';

export const Evolution: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-10">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-[#140d2a]" />
      <div className="absolute left-[10%] top-[-80px] w-72 h-72 bg-brand-orange-deep/20 blur-[90px]" />
      <div className="absolute right-[8%] bottom-[-60px] w-80 h-80 bg-brand-pink-magenta/20 blur-[110px]" />

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
          L&apos;IA évolue avec vous, <br className="hidden sm:block" /> semaine après semaine.
        </h2>
        <p className="text-lg text-white/70">
          Une stratégie organique vivante, optimisée et adaptée à votre rythme.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Analyse continue activée
        </div>
      </div>
    </section>
  );
};

