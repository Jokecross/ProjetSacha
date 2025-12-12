import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: "Et si mon produit n'existe pas encore ?",
    a: "Vous pouvez démarrer avec une simple idée ou une landing minimaliste. L'IA détecte la proposition de valeur et prépare un plan cohérent même avant le lancement.",
  },
  {
    q: 'Sur quelles plateformes l’IA me propose du contenu ?',
    a: 'X (Twitter), LinkedIn, TikTok et Instagram. Nous priorisons automatiquement les plateformes où votre audience et vos concurrents sont actifs.',
  },
  {
    q: 'Comment l’IA analyse les concurrents ?',
    a: "Elle scanne les tops posts, les angles et formats qui performent, puis détecte les content gaps exploitables dans votre niche.",
  },
  {
    q: 'Puis-je refuser des suggestions ?',
    a: 'Oui. Chaque refus ou validation ajuste le ton, le style et les prochains plans. Vous gardez toujours la main.',
  },
  {
    q: 'Est-ce adapté aux débutants ?',
    a: 'Absolument. Les scripts sont prêts à publier et expliqués. Vous progressez en suivant les plans hebdomadaires.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-white py-28 px-4 sm:px-6 lg:px-10" id="faq">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-brand-orange-soft/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-brand-pink-magenta/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[320px,1fr] gap-10 items-start">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange-soft/20 text-brand-orange-deep text-xs font-semibold uppercase tracking-[0.14em]">
                FAQ
              </p>
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">Questions fréquentes</h2>
              <p className="text-slate-500 text-lg">
                Tout ce que vous devez savoir pour lancer votre croissance organique sans risque.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60 p-6 space-y-3">
              <p className="text-sm font-semibold text-slate-900">Une autre question ?</p>
              <p className="text-sm text-slate-500">Notre équipe support (humaine) vous répond en moins de 2 heures.</p>
              <a
                href="mailto:team@organic-ai.app"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-brand-orange-deep"
              >
                Contacter le support
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`group rounded-2xl transition-all duration-300 border ${
                    isOpen ? 'bg-white border-brand-orange-soft/40 shadow-lg shadow-brand-orange-soft/10' : 'bg-slate-50 border-transparent hover:bg-slate-100'
                  }`}
                >
                  <button onClick={() => setOpenIndex(isOpen ? null : idx)} className="w-full flex items-center justify-between p-6 text-left">
                    <span className={`font-semibold text-lg transition-colors duration-300 ${isOpen ? 'text-brand-orange-deep' : 'text-slate-900'}`}>
                      {faq.q}
                    </span>
                    <div
                      className={`relative flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300 ${
                        isOpen ? 'bg-brand-orange-deep text-white rotate-45' : 'bg-white text-slate-400 border border-slate-200 group-hover:border-slate-300'
                      }`}
                    >
                      <Plus size={18} />
                    </div>
                  </button>

                  <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <div className="p-6 pt-0 text-slate-600 leading-relaxed text-base">{faq.a}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};