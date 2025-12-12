import React from 'react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    price: '49€',
    period: '/mois',
    highlight: '',
    features: [
      'Pour valider rapidement votre capacité à attirer du trafic.',
      'Résultats visés : +40–60% de trafic organique.',
    ],
    cta: 'Débloquer le plan',
    style: 'light',
  },
  {
    name: 'Growth',
    price: '99€',
    period: '/mois',
    highlight: 'Recommandé',
    features: [
      'Pour fondateurs visant traction + leads prévisibles.',
      'Résultats visés : +87% trafic, 2–3× de leads, stratégie auto-optimisée.',
    ],
    cta: 'Passer en mode croissance',
    style: 'dark',
  },
  {
    name: 'Scale',
    price: '199€',
    period: '/mois',
    highlight: '',
    features: [
      "Pour équipes marketing voulant automatiser toute l'acquisition organique.",
      'Résultats visés : jusqu’à 5× plus de leads inbound.',
    ],
    cta: 'Scaler mon acquisition',
    style: 'light',
  },
];

export const Pricing: React.FC = () => {
  return (
    <section
      className="relative overflow-hidden bg-slate-50 py-28 px-4 sm:px-6 lg:px-10"
      id="pricing"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10px_10px,#d9dee7_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-8 rounded-3xl border ${
                tier.style === 'dark'
                  ? 'bg-slate-900 text-white border-slate-800 shadow-2xl shadow-brand-orange-soft/30'
                  : 'bg-white text-slate-900 border-slate-200 shadow-lg shadow-slate-200/60'
              }`}
            >
              {tier.style === 'dark' && (
                <div className="absolute top-6 right-6 bg-gradient-brand text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Populaire
                </div>
              )}
              <div className="space-y-2 mb-6">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{tier.name}</p>
                <p className="text-4xl font-extrabold">
                  {tier.price}
                  <span className="text-base font-medium ml-1 text-slate-400">{tier.period}</span>
                </p>
                {tier.highlight && (
                  <p className={`text-sm ${tier.style === 'dark' ? 'text-white/70' : 'text-slate-500'}`}>{tier.highlight}</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <div
                      className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center ${
                        tier.style === 'dark' ? 'bg-white/10 text-white' : 'bg-brand-orange-soft/20 text-brand-orange-deep'
                      }`}
                    >
                      <Check size={14} />
                    </div>
                    <span className={tier.style === 'dark' ? 'text-white' : 'text-slate-700'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  tier.style === 'dark'
                    ? 'bg-gradient-brand text-white hover:opacity-90 shadow-lg'
                    : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};