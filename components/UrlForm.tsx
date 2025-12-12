import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

type Props = {
  onSubmit: (url: string) => void;
  loading?: boolean;
};

export const UrlForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || loading) return;
    onSubmit(url.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl rounded-[20px] border border-white/50 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-4 flex flex-col sm:flex-row gap-3"
    >
      <div className="flex-1 rounded-xl bg-slate-100/70 px-4 py-3 flex items-center ring-1 ring-white/60 border border-slate-200/60">
        <input
          className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
          placeholder="https://votre-produit.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand text-white px-5 py-3 text-sm font-semibold shadow-lg shadow-brand-orange-soft/40 hover:opacity-90 transition disabled:opacity-60"
      >
        {loading ? (
          <>
            <span className="inline-flex h-4 w-4 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
            Analyse...
          </>
        ) : (
          <>
            Analyser
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};

