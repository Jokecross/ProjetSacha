import React from 'react';
import { Calendar, Copy, Play, Check } from 'lucide-react';

const schedule = [
  { time: '09:00', task: 'Publier Thread "Myths"', tag: 'Awareness', tone: 'emerald' },
  { time: '14:00', task: 'Engager avec 5 leaders', tag: 'Network', tone: 'purple' },
  { time: '18:00', task: 'Story Instagram (BTS)', tag: 'Trust', tone: 'amber' },
  { time: 'J+1', task: 'Analyser retombées', tag: 'Data', tone: 'slate' },
];

export const Features: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 px-4 sm:px-6 lg:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#fdf2f8_0%,transparent_32%)] opacity-60 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10 space-y-10">
        <div className="space-y-3 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Votre nouveau <span className="text-gradient-brand">cerveau marketing.</span>
          </h2>
          <p className="text-lg text-slate-500 max-w-3xl md:max-w-4xl">
            Fini les documents PDF illisibles. Organic AI génère des assets prêts à l&apos;emploi, formatés pour l&apos;action immédiate.
          </p>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_70px_-36px_rgba(15,23,42,0.28)] p-6 sm:p-8 space-y-8">
          <div className="grid lg:grid-cols-[1.15fr,0.85fr] gap-6">
            <div className="rounded-[24px] border border-slate-100 bg-white shadow-[0_24px_70px_-32px_rgba(15,23,42,0.25)] overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
                <div className="p-2 bg-brand-orange-soft/20 rounded-xl border border-brand-orange-soft/40">
                  <Calendar className="w-5 h-5 text-brand-orange-deep" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Plan Organique Semaine 1</p>
                  <p className="text-xs text-slate-500">Lundi - Vendredi</p>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {schedule.map((item) => (
                  <div key={item.time} className="px-6 py-5 flex items-center gap-4">
                    <div className="text-xs font-bold text-slate-500 tracking-[0.14em] uppercase w-16">{item.time}</div>
                    <div className="flex-1 text-sm font-semibold text-slate-800">{item.task}</div>
                    <span
                      className={`text-[11px] font-semibold px-3 py-1 rounded-full ${
                        item.tone === 'emerald'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : item.tone === 'purple'
                            ? 'bg-purple-50 text-purple-700 border border-purple-100'
                            : item.tone === 'amber'
                              ? 'bg-amber-50 text-amber-700 border border-amber-100'
                              : 'bg-slate-50 text-slate-700 border border-slate-100'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-[22px] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white p-6 shadow-[0_20px_60px_-28px_rgba(15,23,42,0.35)] border border-slate-800">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-lg font-bold">Scripts de posts</p>
                    <p className="text-xs text-white/60">Généré pour LinkedIn</p>
                  </div>
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15">Copier</span>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3, 4].map((line) => (
                    <div
                      key={line}
                      className="h-2 rounded-full bg-white/12"
                      style={{ width: line === 1 ? '90%' : line === 2 ? '82%' : line === 3 ? '96%' : '74%' }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex gap-3 text-xs font-semibold text-pink-200">
                  <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">#Growth</span>
                  <span className="px-2 py-1 rounded-full bg-white/10 border border-white/10">#SaaS</span>
                </div>
                <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange-soft hover:text-white transition-colors">
                  <Copy className="w-4 h-4" />
                  Copier
                </button>
              </div>

              <div className="rounded-[22px] bg-white border border-slate-200 p-6 shadow-[0_20px_60px_-32px_rgba(15,23,42,0.18)]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">Idées vidéos courtes</p>
                    <p className="text-sm text-slate-500">Hooks validés pour TikTok / Reels</p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-orange-soft/20 text-brand-orange-deep text-[11px] font-semibold uppercase tracking-[0.12em]">
                    HOOK
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                    <Play className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">"3 outils IA que personne ne connaît mais qui..."</p>
                    <p className="text-xs text-slate-500">TikTok / Reels</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 items-stretch">
            <div className="rounded-[20px] border border-slate-200 bg-white shadow-[0_20px_60px_-32px_rgba(15,23,42,0.18)] p-5 space-y-3 h-full">
              <p className="text-lg font-semibold text-slate-900">Objectifs validables</p>
              <div className="space-y-2">
                {[
                  { label: 'Publier 3 posts', value: 'fait', state: 'done' },
                  { label: 'Obtenir 50 leads', value: '32/50', state: 'progress' },
                  { label: 'Lancer la newsletter', value: '0/1', state: 'todo' },
                ].map((goal) => (
                  <div
                    key={goal.label}
                    className="flex items-center justify-between text-sm font-semibold bg-slate-50 rounded-xl px-4 py-3"
                  >
                    <span className="text-slate-700">{goal.label}</span>
                    {goal.state === 'done' ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <span className="text-slate-500">{goal.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[20px] border border-slate-200 bg-white shadow-[0_20px_60px_-32px_rgba(15,23,42,0.18)] p-5 space-y-4 h-full flex flex-col">
              <p className="text-lg font-semibold text-slate-900">Indicateurs</p>
              <div className="flex-1 flex items-end gap-2 h-28">
                {[38, 62, 68, 58, 100].map((h, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-md bg-brand-orange-soft/25"
                    style={{ height: `${h}%`, minHeight: `${h * 0.8}px` }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-sm font-semibold pt-1">
                <span className="text-slate-500">Croissance hebdo</span>
                <span className="text-brand-orange-deep">+12.4%</span>
              </div>
            </div>

            <div className="rounded-[20px] border border-slate-200 bg-white shadow-[0_20px_60px_-32px_rgba(15,23,42,0.18)] p-5 space-y-4 h-full">
              <p className="text-lg font-semibold text-slate-900">Différenciation</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.12em]">Vos unfair advantages</p>
              <div className="flex flex-wrap gap-2">
                {['Angle Contrarian', 'Data Propriétaire', 'Ton Radical'].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-700 shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                “Misez tout sur l&apos;angle contrarian pour percer la saturation du marché...”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};