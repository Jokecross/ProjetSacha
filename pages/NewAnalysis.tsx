import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';
import { Tag } from '../components/ui/Tag';
import { useMockData } from '../context/MockDataContext';
import { AnalysisType } from '../types';

export const NewAnalysis: React.FC = () => {
  const navigate = useNavigate();
  const { createAnalysis } = useMockData();
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState<AnalysisType>('B2B');
  const [summary, setSummary] = useState('');
  const [signals, setSignals] = useState('Bulle avatar auto, Ton ROI, Security mention');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !title.trim()) return;
    setLoading(true);
    try {
      const created = createAnalysis({
        url: url.trim(),
        title: title.trim(),
        type,
        summary: summary.trim() || 'Analyse en cours...',
        signals: signals
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setToast({ type: 'success', message: 'Analyse créée (mock) et ajoutée au pipeline.' });
      setTimeout(() => navigate(`/analyses/${created.id}`), 800);
    } catch (err) {
      setToast({ type: 'error', message: 'Impossible de créer la nouvelle analyse.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <InternalLayout title="Nouvelle analyse" subtitle="Mock complet avant backend" ctaLabel="Retour analyses" ctaTo="/analyses">
      <div className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5 space-y-4"
        >
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Entrée</p>
            <h2 className="text-lg font-extrabold text-slate-900">URL à analyser</h2>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">URL</label>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://votre-produit.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Titre court</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nom produit / référence interne"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AnalysisType)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              >
                <option value="B2B">B2B</option>
                <option value="B2C">B2C</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Propriétaire</label>
              <input
                placeholder="Équipe marketing"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Résumé pré-rempli (optionnel)</label>
            <textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              rows={3}
              placeholder="Ce que l'IA doit regarder ou contexte"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Signaux attendus (séparés par des virgules)</label>
            <textarea
              value={signals}
              onChange={(e) => setSignals(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-orange-deep focus:ring-2 focus:ring-brand-pink-magenta/30 focus:bg-white transition"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Mock complet : la requête backend sera branchée plus tard.
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand text-white px-5 py-3 text-sm font-semibold shadow-lg shadow-brand-orange-soft/40 hover:opacity-90 transition disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Créer l&apos;analyse
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl bg-white text-brand-orange-deep px-5 py-3 text-sm font-semibold border border-brand-orange-soft hover:bg-brand-orange-soft/10 transition"
              onClick={() => navigate('/analyses')}
            >
              Annuler
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {toast && (
            <div
              className={`rounded-2xl border px-4 py-3 flex items-center gap-2 text-sm ${
                toast.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
              {toast.message}
            </div>
          )}

          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Aperçu</p>
                <h2 className="text-lg font-extrabold text-slate-900">Prompt & paramètres (mock)</h2>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-700">
              <p>
                <strong>Model</strong>: gemini-2.5-flash (placeholder)
              </p>
              <p>
                <strong>Profondeur</strong>: 5 URLs — <span className="text-slate-500">Sitemap fallback si présent</span>
              </p>
              <p>
                <strong>Sorties</strong>: résumé, signaux, classification B2B/B2C, score brand-fit.
              </p>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-xs text-slate-600">
                {`Analyze ${url || 'https://votre-produit.com'} and detect tone, promise, ICP hints. Return summary, signals[], type.`}
              </div>
              <div className="flex flex-wrap gap-2">
                <Tag label="Mock" tone="info" />
                <Tag label="Pas de call API" tone="neutral" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </InternalLayout>
  );
};
