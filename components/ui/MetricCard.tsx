import React from 'react';
import { Metric } from '../../types';

type Props = Metric & { icon?: React.ReactNode };

export const MetricCard: React.FC<Props> = ({ label, value, change, positive, icon }) => {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_18px_60px_-34px_rgba(15,23,42,0.35)] p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {icon && <div className="text-slate-500">{icon}</div>}
      </div>
      <p className="text-2xl font-extrabold text-slate-900">{value}</p>
      {change && (
        <span
          className={`inline-flex w-fit px-2.5 py-1 rounded-full text-xs font-semibold ${
            positive ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          {change}
        </span>
      )}
    </div>
  );
};
