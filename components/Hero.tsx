import React, { useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, Check } from 'lucide-react';

const trafficProjection = [
  { name: 'Sem 1', traffic: 120 },
  { name: 'Sem 2', traffic: 420 },
  { name: 'Sem 3', traffic: 980 },
  { name: 'Sem 4', traffic: 1650 },
  { name: 'Sem 5', traffic: 2550 },
  { name: 'Sem 6', traffic: 3600 },
];

export const Hero: React.FC = () => {
  const [url, setUrl] = useState('');

  return (
    <section className="relative overflow-hidden pt-28 pb-24 px-4 sm:px-6 lg:px-10 bg-[radial-gradient(circle_at_30%_30%,#e5e7eb_1px,transparent_0)] bg-[length:18px_18px]">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#fff9f5] -z-10" />
      <div className="absolute right-0 top-0 w-80 h-80 bg-brand-pink-magenta/10 blur-[90px] rounded-full -z-10" />
      <div className="absolute left-[-120px] bottom-[-80px] w-[420px] h-[420px] bg-brand-orange-deep/5 blur-[110px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Déjà utilisé par +1,200 founders & makers
          </div>
        </div>

        <div className="text-center mt-6 space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
            Votre partenaire IA qui scale votre SaaS en{' '}
            <span className="text-gradient-brand">marketing organique, à votre place.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            L’IA analyse votre produit, vos features, votre marché, vos concurrents et les tendances qui convertisse en tant réel pour créer une stratégie organique ciblant votre client idéal.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="w-full sm:w-[360px] bg-slate-900 text-white rounded-full px-5 py-3 flex items-center shadow-lg shadow-slate-900/20">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="votre-produit.com"
              className="w-full bg-transparent outline-none placeholder:text-slate-400 text-sm"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-slate-900 text-white font-semibold shadow-lg shadow-slate-900/15 hover:bg-slate-800 transition-colors">
            Générer ma stratégie maintenant
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-14 bg-white border border-slate-200 rounded-[28px] shadow-2xl shadow-slate-200/60 overflow-hidden">
          <div className="px-4 sm:px-6 py-6">
            <div className="grid md:grid-cols-[320px,1fr] gap-8 items-center">
              <div className="space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Plan actuel</p>
                <div className="rounded-2xl border border-brand-orange-soft/30 bg-[#fff6f1] p-5 shadow-inner">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Semaine 1</p>
                      <p className="text-xs text-slate-500">Focus: Autorité</p>
                    </div>
                    <span className="text-xs font-semibold text-brand-orange-deep bg-white px-3 py-1 rounded-full border border-brand-orange-soft/40">
                      En cours
                    </span>
                  </div>
                  <div className="mt-4 h-1.5 rounded-full bg-white/60">
                    <div className="h-full w-3/4 rounded-full bg-gradient-brand" />
                  </div>
                </div>

                <div className="space-y-3">
                  {['Analyse concurrents', 'Positionnement', 'Génération Scripts'].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                      <div className="w-5 h-5 rounded-full border border-slate-200 flex items-center justify-center text-brand-pink-magenta text-xs">
                        <Check size={14} />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[24px] border border-slate-100 bg-gradient-to-b from-white to-[#fff7f3] p-5 shadow-inner">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Croissance Organique Estimée</p>
                    <p className="text-xs text-slate-500">Basé sur l'analyse de 14 concurrents</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-extrabold text-brand-orange-deep">+420%</p>
                    <p className="text-[11px] text-slate-500">vs moyenne du marché</p>
                  </div>
                </div>
                <div className="mt-6 h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trafficProjection}>
                      <defs>
                        <linearGradient id="heroTraffic" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F36E46" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#F36E46" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                      <YAxis
                        stroke="#94a3b8"
                        tickLine={false}
                        axisLine={false}
                        domain={[0, 3800]}
                        ticks={[0, 950, 1900, 2850, 3800]}
                      />
                      <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1f2937', borderRadius: 12, color: '#fff' }} />
                      <Area
                        type="monotone"
                        dataKey="traffic"
                        stroke="#F36E46"
                        strokeWidth={3}
                        fill="url(#heroTraffic)"
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};