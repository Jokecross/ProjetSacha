import React from 'react';
import { Sparkles } from 'lucide-react';

type Props = {
  type: 'B2B' | 'B2C' | null;
  summary: string;
  signals: string[];
  loading?: boolean;
};

const avatarStyles = {
  B2B: 'from-slate-900 via-slate-800 to-slate-700',
  B2C: 'from-pink-500 via-fuchsia-500 to-orange-400',
};

export const AvatarCard: React.FC<Props> = ({ type, summary, signals, loading }) => {
  const badgeColor =
    type === 'B2B'
      ? 'bg-slate-900 text-white border border-slate-800'
      : 'bg-pink-100 text-pink-700 border border-pink-200';

  return (
    <div className="rounded-[26px] border border-white/70 bg-white/90 backdrop-blur shadow-[0_30px_90px_-45px_rgba(15,23,42,0.32)] p-6 flex flex-col gap-5 relative overflow-hidden">
      <div className="absolute -top-16 -right-12 w-44 h-44 bg-brand-pink-magenta/8 blur-3xl" />
      <div className="absolute -bottom-16 left-4 w-36 h-36 bg-brand-orange-deep/8 blur-3xl" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`w-16 h-16 rounded-full bg-gradient-to-br ${
              type ? avatarStyles[type] : 'from-slate-200 to-slate-100'
            } relative overflow-hidden ring-4 ring-white/60 border border-white/40`}
          >
            <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold opacity-20 tracking-widest">
              {type ?? 'IA'}
            </div>
            <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white/60" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">{type ? `Avatar ${type}` : 'Avatar IA'}</p>
            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}>
              {type ?? 'En attente'}
            </span>
          </div>
        </div>
        <Sparkles className="w-4 h-4 text-brand-pink-magenta" />
      </div>

      <div className="relative">
        <div className="absolute left-6 top-2 w-9 h-9 bg-white rotate-45 border border-slate-200/60 rounded-sm shadow-sm" />
        <div className="relative ml-8 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_18px_60px_-34px_rgba(15,23,42,0.35)]">
          {loading ? (
            <div className="space-y-2 animate-pulse">
              <div className="h-3 rounded bg-slate-200 w-3/4" />
              <div className="h-3 rounded bg-slate-200 w-1/2" />
            </div>
          ) : (
            <p className="text-sm text-slate-700 leading-relaxed">{summary || "L'IA prépare son analyse..."}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Ce que l&apos;IA a vu</p>
        <div className="flex flex-wrap gap-2">
          {(loading ? Array.from({ length: 4 }).map((_, i) => `...${i}`) : signals).map((sig, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                loading
                  ? 'bg-slate-100 animate-pulse'
                  : 'bg-white border border-slate-200 text-slate-700 shadow-sm'
              }`}
            >
              {loading ? '' : sig}
            </span>
          ))}
        </div>
      </div>

      <button
        disabled
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 text-white px-4 py-2 text-sm font-semibold opacity-70 cursor-not-allowed"
      >
        Continuer (bientôt)
      </button>
    </div>
  );
};

