import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Copy, ExternalLink, Play } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Tag } from '../components/ui/Tag';
import { useMockData } from '../context/MockDataContext';

export const AnalysisDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { analyses, tasks, runLogs } = useMockData();

  const analysis = useMemo(() => analyses.find((a) => a.id === id), [analyses, id]);
  const relatedTasks = useMemo(() => tasks.filter((t) => t.analysisId === id), [tasks, id]);
  const relatedLogs = useMemo(() => runLogs.filter((l) => l.analysisId === id), [runLogs, id]);

  if (!analysis) {
    return (
      <InternalLayout title="Analyse introuvable">
        <div className="rounded-2xl border border-red-100 bg-red-50 text-red-700 p-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5" />
          Impossible de trouver l&apos;analyse.
          <button
            onClick={() => navigate('/analyses')}
            className="ml-auto px-3 py-2 rounded-xl bg-white border border-red-100 text-sm font-semibold"
          >
            Retour
          </button>
        </div>
      </InternalLayout>
    );
  }

  return (
    <InternalLayout
      title={analysis.title}
      subtitle={analysis.url}
      ctaLabel="Lancer à nouveau"
      ctaTo="/analyses/new"
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </button>
        <StatusBadge status={analysis.status} />
        <Tag label={analysis.type} tone="info" />
        <Tag label={`Score ${analysis.score || '—'}`} tone="neutral" />
        <Tag label={`Owner ${analysis.owner}`} tone="neutral" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Résumé</p>
                <h2 className="text-lg font-extrabold text-slate-900">Ce que l&apos;IA a compris</h2>
              </div>
              <button className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 px-3 py-2 rounded-xl border border-slate-200 bg-white">
                <Copy className="w-4 h-4" />
                Copier
              </button>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{analysis.summary}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {analysis.signals.map((sig) => (
                <Tag key={sig} label={sig} tone="neutral" />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Tâches</p>
                <h2 className="text-lg font-extrabold text-slate-900">À exécuter</h2>
              </div>
            </div>
            <div className="space-y-3">
              {relatedTasks.length ? (
                relatedTasks.map((t) => (
                  <div key={t.id} className="rounded-xl border border-slate-200/60 bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Tag label={t.priority.toUpperCase()} tone={t.priority === 'high' ? 'brand' : 'neutral'} />
                        {t.channel && <Tag label={t.channel} tone="info" />}
                      </div>
                      <p className="text-xs text-slate-500">{t.assignee}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{t.title}</p>
                    {t.dueDate && <p className="text-xs text-slate-500">Due {t.dueDate}</p>}
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500">Pas de tâches liées pour le moment.</div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Logs</p>
                <h2 className="text-lg font-extrabold text-slate-900">Historique</h2>
              </div>
            </div>
            <div className="space-y-3">
              {relatedLogs.length ? (
                relatedLogs.map((log) => (
                  <div key={log.id} className="rounded-xl border border-slate-200/60 bg-white px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusBadge status={log.level === 'error' ? 'error' : log.level === 'warning' ? 'pending' : 'success'} />
                      <p className="text-xs text-slate-500">{log.timestamp}</p>
                    </div>
                    <p className="text-sm text-slate-800">{log.message}</p>
                  </div>
                ))
              ) : (
                <div className="text-sm text-slate-500">Aucun log pour cette analyse.</div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Actions rapides</p>
                <h2 className="text-lg font-extrabold text-slate-900">Exports & relance</h2>
              </div>
            </div>
            <div className="grid gap-3">
              <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 hover:bg-slate-100">
                <ExternalLink className="w-4 h-4" />
                Ouvrir l&apos;URL
              </button>
              <button className="flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 hover:bg-slate-100">
                <Copy className="w-4 h-4" />
                Copier le résumé
              </button>
              <button className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-brand text-white text-sm font-semibold shadow-md hover:opacity-90">
                <Play className="w-4 h-4" />
                Relancer (mock)
              </button>
            </div>
          </div>
        </div>
      </div>
    </InternalLayout>
  );
};
