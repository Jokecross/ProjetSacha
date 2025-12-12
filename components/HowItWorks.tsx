import React from 'react';
import { CalendarCheck, Search, Sparkles } from 'lucide-react';

const steps = [
  {
    title: 'Entrez votre URL',
    description:
      'Onboarding instantané. Que vous ayez une landing page ou juste un MVP, l’IA détecte votre proposition de valeur.',
    icon: <Search className="w-5 h-5 text-slate-900" />,
    accent: '1',
    tone: 'light',
  },
  {
    title: "L'IA scanne le marché",
    description:
      'Elle analyse 20+ concurrents, extrait les hooks viraux et identifie les lacunes de contenu (Content Gaps) à exploiter.',
    icon: <Sparkles className="w-5 h-5 text-white" />,
    accent: '2',
    tone: 'dark',
  },
  {
    title: 'Recevez la stratégie',
    description:
      "Un plan d’action semaine par semaine. Scripts, angles, formats. Vous n’avez plus qu’à valider et publier.",
    icon: <CalendarCheck className="w-5 h-5 text-slate-900" />,
    accent: '3',
    tone: 'light',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#f9fafc] py-24 px-4 sm:px-6 lg:px-10" id="how-it-works">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f9fafc] to-white" />
      <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            De l&apos;URL à la <span className="text-gradient-brand">Stratégie</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            Nous avons transformé des semaines de recherche marketing en un processus de 30 secondes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className={`relative rounded-[26px] border p-6 space-y-4 ${
                step.tone === 'dark'
                  ? 'bg-slate-900 text-white border-slate-800 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.55)]'
                  : 'bg-white text-slate-900 border-slate-200 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.35)]'
              } ${idx === 0 ? 'bg-[radial-gradient(circle_at_30%_30%,#e5e7eb_1px,transparent_0)] bg-[length:18px_18px]' : ''}`}
            >
              {step.tone === 'dark' && (
                <div className="absolute -top-10 -right-6 w-40 h-40 bg-brand-orange-deep/25 blur-3xl rounded-full" />
              )}
              <div className="flex items-center justify-between">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                    step.tone === 'dark' ? 'bg-white/10 border border-white/10' : 'bg-slate-900 text-white'
                  }`}
                >
                  {step.icon}
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    step.tone === 'dark' ? 'bg-white/10 text-white border border-white/10' : 'bg-brand-orange-soft/30 text-brand-orange-deep'
                  }`}
                >
                  {step.accent}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className={step.tone === 'dark' ? 'text-white/70' : 'text-slate-500'}>{step.description}</p>
              </div>

              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                <div
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                    step.tone === 'dark'
                      ? 'bg-gradient-to-br from-[#f75c59] via-[#f32dbd] to-[#7c3aed] text-white border-transparent shadow-lg shadow-brand-orange-soft/40'
                      : 'bg-white text-slate-900 border-slate-200 shadow-md'
                  }`}
                >
                  {step.accent}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a href="#pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange-deep hover:text-slate-900 transition-colors">
            Voir un exemple de résultat →
          </a>
        </div>
      </div>
    </section>
  );
};
