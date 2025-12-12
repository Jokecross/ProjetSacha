import React from 'react';
import { AnalysisStatus } from '../../types';

type Props = {
  status: AnalysisStatus;
};

const styles: Record<AnalysisStatus, { bg: string; text: string; label: string }> = {
  success: { bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', text: 'Succès', label: 'Succès' },
  pending: { bg: 'bg-amber-50 border-amber-200 text-amber-700', text: 'En attente', label: 'En attente' },
  running: { bg: 'bg-sky-50 border-sky-200 text-sky-700', text: 'En cours', label: 'En cours' },
  error: { bg: 'bg-red-50 border-red-200 text-red-700', text: 'Erreur', label: 'Erreur' },
};

export const StatusBadge: React.FC<Props> = ({ status }) => {
  const style = styles[status];
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text}`}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {style.label}
    </span>
  );
};
