import React from 'react';
import { Check } from 'lucide-react';

const testimonials = [
  {
    quote:
      "J'ai arrêté de perdre 2h par jour sur LinkedIn. Organic AI me donne mes scripts le lundi matin, je programme tout, et je bosse sur mon produit le reste de la semaine.",
    name: 'Thomas D.',
    role: 'Founder @ SaaSMaker',
  },
  {
    quote:
      "L'analyse des content gaps est effrayante de précision. J'ai doublé mon trafic en 3 semaines juste en traitant les sujets que mes concurrents ignoraient complètement.",
    name: 'Sarah L.',
    role: 'Freelance Copywriter',
  },
  {
    quote:
      "Enfin un outil qui comprend que je ne suis pas un expert marketing. C'est clair, actionnable, et les résultats sont là. Le ROI est immédiat.",
    name: 'Marc R.',
    role: 'Indie Maker',
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 px-4 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-[0.14em]">
            La communauté valide
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Ils ont hacké leur <span className="text-gradient-brand">croissance.</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-3xl mx-auto">
            Déjà adopté par les meilleurs solopreneurs et équipes marketing pour scaler sans burn-out.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="rounded-[22px] border border-slate-200 bg-white shadow-lg shadow-slate-200/60 p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-slate-800 text-lg leading-relaxed">{t.quote}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold border border-emerald-100">
                  <Check size={14} />
                  Vérifié
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-8 opacity-70">
          {['TechCrunch', 'ProductHunt', 'IndieHackers', 'HackerNews'].map((brand) => (
            <span key={brand} className="text-sm font-semibold text-slate-300 tracking-widest uppercase">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

