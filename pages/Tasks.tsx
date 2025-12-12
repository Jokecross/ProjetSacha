import React from 'react';
import { CheckCircle2, Clock3, Sparkles } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';
import { Tag } from '../components/ui/Tag';
import { useMockData } from '../context/MockDataContext';

const statusTone = {
  todo: 'info',
  doing: 'brand',
  done: 'neutral',
} as const;

export const Tasks: React.FC = () => {
  const { tasks } = useMockData();

  const grouped = {
    todo: tasks.filter((t) => t.status === 'todo'),
    doing: tasks.filter((t) => t.status === 'doing'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  const columns = [
    { key: 'todo', label: 'À faire', icon: Clock3 },
    { key: 'doing', label: 'En cours', icon: Sparkles },
    { key: 'done', label: 'Terminé', icon: CheckCircle2 },
  ] as const;

  return (
    <InternalLayout title="Tâches & contenus" subtitle="Livrables générés par l’IA et actions à suivre">
      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((col) => {
          const Icon = col.icon;
          return (
            <div key={col.key} className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-slate-600" />
                  <p className="text-sm font-extrabold text-slate-900">{col.label}</p>
                </div>
                <Tag label={`${grouped[col.key].length}`} tone="info" />
              </div>
              <div className="space-y-3">
                {grouped[col.key].length ? (
                  grouped[col.key].map((t) => (
                    <div key={t.id} className="rounded-xl border border-slate-200/60 bg-white px-3 py-3 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Tag label={t.priority.toUpperCase()} tone={t.priority === 'high' ? 'brand' : 'neutral'} />
                          {t.channel && <Tag label={t.channel} tone="info" />}
                        </div>
                        <p className="text-xs text-slate-500">{t.assignee}</p>
                      </div>
                      <p className="text-sm font-semibold text-slate-900 mt-1">{t.title}</p>
                      {t.analysisId && <p className="text-xs text-slate-500">Analyse {t.analysisId}</p>}
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-slate-500 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                    Rien pour l’instant.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </InternalLayout>
  );
};
