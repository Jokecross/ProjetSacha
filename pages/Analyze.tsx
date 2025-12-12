import React, { useState } from 'react';
import { AvatarCard } from '../components/AvatarCard';
import { UrlForm } from '../components/UrlForm';
import { analyzeUrl, AnalyzeResult } from '../services/analyzeService';
import { Sparkles, Wand2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Analyze: React.FC = () => {
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAnalyze = async (url: string) => {
    setError(null);
    setLoading(true);
    try {
      const res = await analyzeUrl(url);
      setResult(res);
    } catch (e) {
      setError("Une erreur est survenue lors de l'analyse.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f9fafc] bg-[radial-gradient(circle_at_30%_30%,#e5e7eb_1px,transparent_0)] bg-[length:18px_18px] pb-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 left-1/3 w-96 h-96 bg-brand-pink-magenta/12 blur-[150px]" />
        <div className="absolute bottom-0 right-[-80px] w-[420px] h-[420px] bg-brand-orange-deep/14 blur-[180px]" />
      </div>

      <main className="min-h-screen px-4 sm:px-8 relative z-10 flex items-center justify-center">
        <div className="max-w-4xl w-full space-y-8">
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-semibold text-slate-700">
              <div className="w-8 h-8 rounded-xl bg-gradient-brand text-white font-bold flex items-center justify-center">OA</div>
              OrgaNic AI
            </div>
          </div>
          <div className="text-center space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Colle ton MVP ou SaaS</h1>
            <p className="text-slate-500 text-sm sm:text-base">
              L&apos;IA détecte B2B/B2C et te résume la proposition en quelques secondes.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600">
              <span className="px-3 py-1 rounded-full bg-white border border-slate-200">Détection ton &amp; promesse</span>
              <span className="px-3 py-1 rounded-full bg-white border border-slate-200">Bulle avatar auto</span>
            </div>
          </div>

          <div className="flex justify-center">
            <UrlForm onSubmit={handleAnalyze} loading={loading} />
          </div>

          {loading && (
            <div className="max-w-3xl mx-auto w-full rounded-[20px] border border-white/70 bg-white/90 backdrop-blur shadow-[0_24px_70px_-36px_rgba(15,23,42,0.32)] p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-brand text-white flex items-center justify-center font-semibold shadow-lg shadow-brand-orange-soft/30">
                  IA
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900">Analyse en cours...</p>
                  <p className="text-xs text-slate-500">Scan du site, classification B2B/B2C et résumé</p>
                </div>
              </div>
              <div className="relative w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-orange-deep via-brand-pink-magenta to-brand-orange-deep opacity-40" />
                <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-brand animate-[slowslide_2.8s_ease-in-out_infinite]" />
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
                Merci, l’IA lit ton site (animation lente pour visualiser)
              </div>
            </div>
          )}

          {error && (
            <div className="text-center text-sm text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2">
              {error}
            </div>
          )}

          {!loading && result && (
            <div className="max-w-4xl mx-auto w-full rounded-[26px] border border-white/70 bg-white/94 backdrop-blur shadow-[0_32px_90px_-45px_rgba(15,23,42,0.32)] p-6 space-y-4 relative overflow-hidden">
              <div className="absolute -top-12 -right-10 w-48 h-48 bg-brand-pink-magenta/10 blur-3xl" />
              <div className="absolute -bottom-10 left-2 w-36 h-36 bg-brand-orange-deep/10 blur-3xl" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-brand text-white font-bold flex items-center justify-center text-sm shadow-lg shadow-brand-orange-soft/30">
                    {result.type}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Résumé du concept</p>
                    <p className="text-xs text-slate-500">Classification automatique : {result.type}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">
                  DA cohérente
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-900">Ce que l&apos;IA a retenu</p>
                <div className="flex flex-wrap gap-2">
                  {result.signals.map((sig, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-sm"
                    >
                      {sig}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  className="w-full rounded-xl bg-gradient-brand text-white py-3 text-sm font-semibold shadow-lg shadow-brand-orange-soft/40 hover:opacity-90 transition"
                  onClick={() => navigate('/payment')}
                >
                  Commencer
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

