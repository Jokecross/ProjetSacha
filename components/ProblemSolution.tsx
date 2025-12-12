import React from 'react';
import { Check, X } from 'lucide-react';

const painPoints = [
  'Vos concurrents publient 10x plus que vous',
  'Vous passez 3h sur un post vu par 12 personnes',
  'Syndrome de la page blanche constant',
  'Aucune idée si votre niche est saturée',
];

const benefits = [
  'Plan généré par IA en 30 secondes chrono',
  'Analyse profonde des angles inexploités',
  'Scripts psychologiques prêts à copier-coller',
  'Croissance prédictible et scalable',
];

export const ProblemSolution: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 px-4 sm:px-6 lg:px-10" id="solution">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#f1f5f9_0%,transparent_30%)] opacity-70 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Restez concentré sur ce qui compte{' '}
            <span className="bg-gradient-to-r from-slate-900 via-slate-900 to-brand-pink-magenta bg-clip-text text-transparent">
              vraiment.
            </span>
          </h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            La méthode traditionnelle ne fonctionne plus. Le marché est saturé, et poster &quot;au feeling&quot; est une perte de temps.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-[#f6f8fb] p-8 shadow-lg shadow-slate-200/60">
            <h3 className="text-2xl font-bold text-slate-800 mb-1">Sans stratégie</h3>
            <p className="text-slate-500 mb-6">La méthode &quot;Espoir&quot;</p>
            <ul className="space-y-4">
              {painPoints.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <div className="mt-1 w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                    <X size={16} />
                  </div>
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-orange-deep via-brand-pink-magenta to-[#f84a8b] text-white p-8 shadow-2xl shadow-brand-orange-soft/40">
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold uppercase tracking-[0.14em]">
                Nouvelle ère
              </div>
              <div>
                <p className="text-2xl font-bold">Avec Organic AI</p>
                <p className="text-white/75">Dominance par la data</p>
              </div>
              <ul className="space-y-4">
                {benefits.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-1 w-7 h-7 rounded-full bg-white text-brand-pink-magenta flex items-center justify-center shadow">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="leading-relaxed font-semibold">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-white/20 flex flex-wrap items-center gap-4 text-sm">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-white/20 backdrop-blur text-white flex items-center justify-center text-xs font-bold"
                    >
                      {i === 3 ? '1k+' : `+${i}`}
                    </div>
                  ))}
                </div>
                <span className="text-white font-semibold">+1,240 créateurs ont switché</span>
              </div>
            </div>
            <div className="absolute -bottom-24 -right-10 w-64 h-64 bg-white/15 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};