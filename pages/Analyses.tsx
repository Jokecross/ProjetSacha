import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Tag } from '../components/ui/Tag';
import { useMockData } from '../context/MockDataContext';
import { AnalysisStatus, AnalysisType } from '../types';

export const Analyses: React.FC = () => {
  const { analyses } = useMockData();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<AnalysisStatus | 'all'>('all');
  const [type, setType] = useState<AnalysisType | 'all'>('all');
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return analyses.filter((a) => {
      const matchesQuery =
        !query ||
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.url.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === 'all' || a.status === status;
      const matchesType = type === 'all' || a.type === type;
      return matchesQuery && matchesStatus && matchesType;
    });
  }, [analyses, query, status, type]);

  return (
    <InternalLayout
      title="Analyses"
      subtitle="Toutes les analyses IA organiques"
      ctaLabel="Nouvelle analyse"
      ctaTo="/analyses/new"
    >
      <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-4 mb-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-600 w-full md:max-w-sm">
            <Search className="w-4 h-4" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par titre ou URL"
              className="w-full bg-transparent outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700">
              <Filter className="w-4 h-4" />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as AnalysisStatus | 'all')}
                className="bg-transparent border-none outline-none text-sm text-slate-700"
              >
                <option value="all">Statut: Tous</option>
                <option value="success">Succès</option>
                <option value="running">En cours</option>
                <option value="pending">En attente</option>
                <option value="error">Erreur</option>
              </select>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as AnalysisType | 'all')}
                className="bg-transparent border-none outline-none text-sm text-slate-700"
              >
                <option value="all">Type: Tous</option>
                <option value="B2B">B2B</option>
                <option value="B2C">B2C</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] overflow-hidden">
        <div className="grid grid-cols-12 px-4 py-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-[0.12em]">
          <div className="col-span-3">Titre</div>
          <div className="col-span-2">Type</div>
          <div className="col-span-2">Score</div>
          <div className="col-span-2">Statut</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>

        <div className="divide-y divide-slate-200/70">
          {filtered.map((a) => (
            <div key={a.id} className="grid grid-cols-12 px-4 py-4 items-center bg-white hover:bg-slate-50 transition">
              <div className="col-span-3">
                <p className="text-sm font-semibold text-slate-900">{a.title}</p>
                <p className="text-xs text-slate-500">{a.url}</p>
              </div>
              <div className="col-span-2">
                <Tag label={a.type} tone="info" />
              </div>
              <div className="col-span-2">
                {a.score ? (
                  <span className="text-sm font-semibold text-slate-900">{a.score}/100</span>
                ) : (
                  <span className="text-sm text-slate-500">—</span>
                )}
              </div>
              <div className="col-span-2">
                <StatusBadge status={a.status} />
              </div>
              <div className="col-span-3 flex justify-end gap-2">
                <button
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  onClick={() => navigate(`/analyses/${a.id}`)}
                >
                  Ouvrir
                </button>
                <button
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  onClick={() => navigate('/analyses/new')}
                >
                  Dupliquer
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-slate-500">Aucune analyse pour ces filtres.</div>
          )}
        </div>
      </div>
    </InternalLayout>
  );
};
