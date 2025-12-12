import React from 'react';
import { LockKeyhole, ShieldCheck, Webhook } from 'lucide-react';
import { InternalLayout } from '../components/InternalLayout';

export const Settings: React.FC = () => {
  return (
    <InternalLayout title="Paramètres" subtitle="Préparer l’intégration backend et la sécurité">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Auth</p>
              <h2 className="text-lg font-extrabold text-slate-900">SSO & RBAC (mock)</h2>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Provider</label>
            <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none" disabled>
              <option>Google SSO (à brancher)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Rôles</label>
            <input
              value="admin, editor, viewer"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              disabled
            />
          </div>
          <p className="text-xs text-slate-500">Les inputs sont mockés en attendant le backend.</p>
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5 space-y-4">
          <div className="flex items-center gap-2">
            <LockKeyhole className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Clés</p>
              <h2 className="text-lg font-extrabold text-slate-900">Gemini API key (mock)</h2>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">GEMINI_API_KEY</label>
            <input
              value="••••••••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none"
              disabled
            />
          </div>
          <p className="text-xs text-slate-500">Stockage à déplacer côté backend sécurisé.</p>
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur shadow-[0_22px_70px_-38px_rgba(15,23,42,0.3)] p-5 space-y-4 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Webhook className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-[0.14em]">Webhooks</p>
              <h2 className="text-lg font-extrabold text-slate-900">Notifications (mock)</h2>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {['Slack', 'CRM', 'Webhook custom', 'Email ops'].map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800">
                {item} — <span className="text-slate-500">à connecter</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InternalLayout>
  );
};
