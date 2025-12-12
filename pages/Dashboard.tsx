import React, { useMemo } from 'react';
import { CalendarClock, Rocket, Sparkles, Target } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';
import { MetricCard } from '../components/ui/MetricCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Tag } from '../components/ui/Tag';
import { useMockData } from '../context/MockDataContext';

export const Dashboard: React.FC = () => {
  const { analyses, tasks, runLogs } = useMockData();

  const metrics = useMemo(() => {
    const done = analyses.filter((a) => a.status === 'success').length;
    const total = analyses.length || 1;
    const successRate = Math.round((done / total) * 100);
    return [
      { label: 'Analyses', value: String(analyses.length), change: '+3 cette semaine', positive: true, icon: <Rocket className="w-4 h-4" /> },
      { label: 'Succès', value: `${successRate}%`, change: 'taux de succès', positive: true, icon: <Target className="w-4 h-4" /> },
      { label: 'Tâches actives', value: String(tasks.filter((t) => t.status !== 'done').length), change: 'dont contenus en cours', positive: false, icon: <Sparkles className="w-4 h-4" /> },
      { label: 'Runs en attente', value: String(analyses.filter((a) => a.status === 'pending' || a.status === 'running').length), change: 'pipeline', positive: false, icon: <CalendarClock className="w-4 h-4" /> },
    ];
  }, [analyses, tasks]);

  const recentAnalyses = analyses.slice(0, 4);
  const activeTasks = tasks.filter((t) => t.status !== 'done').slice(0, 4);
  const recentLogs = runLogs.slice(0, 4);

  return (
    <InternalLayout
      title="Dashboard interne"
      subtitle="Suivi des analyses organiques et actions"
      ctaLabel="Nouvelle analyse"
      ctaTo="/analyses/new"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {metrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Analyses récentes</p>
              <h2 className="text-lg font-extrabold text-slate-900">Pipeline</h2>
            </div>
            <Tag label="Live" tone="brand" />
          </div>
          <div className="space-y-3">
            {recentAnalyses.map((a) => (
              <div
                key={a.id}
                className="rounded-xl border border-slate-200/60 bg-white px-4 py-3 flex items-start justify-between gap-3 shadow-sm"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                    <Tag label={a.type} tone="info" />
                  </div>
                  <p className="text-xs text-slate-500">{a.url}</p>
                  <p className="text-sm text-slate-700">{a.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {a.signals.slice(0, 3).map((sig) => (
                      <Tag key={sig} label={sig} tone="neutral" />
                    ))}
                  </div>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Tâches</p>
                <h2 className="text-lg font-extrabold text-slate-900">À suivre</h2>
              </div>
              <Tag label="Ops" tone="info" />
            </div>
            <div className="space-y-3">
              {activeTasks.map((t) => (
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
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Logs</p>
                <h2 className="text-lg font-extrabold text-slate-900">Derniers événements</h2>
              </div>
            </div>
            <div className="space-y-3">
              {recentLogs.map((log) => (
                <div key={log.id} className="rounded-xl border border-slate-200/60 bg-white px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <StatusBadge status={log.level === 'error' ? 'error' : log.level === 'warning' ? 'pending' : 'success'} />
                    <p className="text-xs text-slate-500">{log.timestamp}</p>
                  </div>
                  <p className="text-sm text-slate-800">{log.message}</p>
                  <p className="text-xs text-slate-500">Analyse {log.analysisId}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </InternalLayout>
  );
};
