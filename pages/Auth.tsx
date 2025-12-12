import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'signup'>('signup');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/analyze');
  };

  return (
    <div className="min-h-screen bg-[#f9fafc] bg-[radial-gradient(circle_at_30%_30%,#e5e7eb_1px,transparent_0)] bg-[length:18px_18px] relative overflow-hidden flex items-center justify-center px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 -left-10 w-80 h-80 bg-brand-pink-magenta/14 blur-[120px]" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 bg-brand-orange-deep/14 blur-[140px]" />
      </div>

      <div className="max-w-4xl w-full relative z-10 space-y-8">
        <div className="space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-semibold text-slate-700">
            <div className="w-8 h-8 rounded-xl bg-gradient-brand text-white font-bold flex items-center justify-center">OA</div>
            OrgaNic AI
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Espace IA, sans friction</h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto">
              Auth en 10 secondes, avatars IA prêts pour analyser ton MVP/SaaS dès ta première URL.
            </p>
          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-[28px] border border-white/60 bg-white/90 backdrop-blur shadow-[0_30px_90px_-45px_rgba(243,45,189,0.35)] p-6 sm:p-8"
        >
          <div className="flex items-center flex-wrap gap-2 text-xs font-semibold text-slate-600">
            <span className="px-3 py-1 rounded-full bg-gradient-brand text-white shadow-sm">Sécurisé</span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-brand-orange-deep">Rapide</span>
            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-brand-pink-magenta">DA cohérente</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2 text-sm font-semibold text-slate-600 bg-slate-100 rounded-full p-1">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`px-4 py-2 rounded-full transition ${
                  mode === 'login' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`px-4 py-2 rounded-full transition ${
                  mode === 'signup' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Inscription
              </button>
            </div>
            <Sparkles className="w-5 h-5 text-brand-pink-magenta" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input
              type="email"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
              placeholder="toi@startup.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Mot de passe</label>
            <input
              type="password"
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
              placeholder="••••••••"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand text-white px-4 py-3 text-sm font-semibold shadow-lg shadow-brand-orange-soft/40 hover:opacity-90 transition"
            >
              {mode === 'login' ? 'Se connecter' : "Créer un compte"}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl bg-white text-brand-orange-deep px-4 py-3 text-sm font-semibold border border-brand-orange-soft hover:bg-brand-orange-soft/10 transition"
            >
              Continuer plus tard
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-brand-orange-deep" />
            Connexion sécurisée — pas de carte bancaire demandée.
          </div>
        </form>
      </div>
    </div>
  );
};
