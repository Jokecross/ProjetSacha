import React from 'react';

type Props = {
  label: string;
  tone?: 'neutral' | 'brand' | 'info';
};

const tones = {
  neutral: 'bg-white border border-slate-200 text-slate-700',
  brand: 'bg-gradient-brand text-white border border-white/30',
  info: 'bg-slate-100 text-slate-700 border border-slate-200',
};

export const Tag: React.FC<Props> = ({ label, tone = 'neutral' }) => {
  return (
    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${tones[tone]}`}>{label}</span>
  );
};
