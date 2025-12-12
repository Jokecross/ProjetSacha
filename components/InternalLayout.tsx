import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ChartNoAxesColumn, Cog, LayoutDashboard, Plus, Sparkles, StickyNote } from 'lucide-react';

type Props = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTo?: string;
};

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyses', label: 'Analyses', icon: ChartNoAxesColumn },
  { to: '/analyses/new', label: 'Nouvelle analyse', icon: Plus },
  { to: '/tasks', label: 'Tâches & contenus', icon: StickyNote },
  { to: '/settings', label: 'Paramètres', icon: Cog },
];

export const InternalLayout: React.FC<Props> = ({ children, title, subtitle, ctaLabel, ctaTo }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f9fafc] text-slate-900 flex">
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-200/80">
          <div className="w-10 h-10 rounded-xl bg-gradient-brand text-white font-bold flex items-center justify-center shadow-md">OA</div>
          <div>
            <p className="text-sm font-semibold text-slate-900">OrgaNic AI</p>
            <p className="text-xs text-slate-500">Espace interne</p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition hover:bg-slate-100 ${
                    isActive ? 'bg-slate-900 text-white shadow-sm shadow-slate-900/10' : 'text-slate-700'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="p-4">
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-4 shadow-lg shadow-slate-900/20">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="w-4 h-4" />
              Mode IA
            </div>
            <p className="text-xs text-white/80 mt-2">
              Analyse organique activée. Prête pour les prochaines URL.
            </p>
            <button
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-3 py-2 text-xs font-semibold w-full justify-center"
              onClick={() => navigate('/analyses/new')}
            >
              <Plus className="w-4 h-4" />
              Nouvelle analyse
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200/70 px-4 sm:px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">OrgaNic AI</p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">{title || 'Espace interne'}</h1>
              {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-2">
              {ctaLabel && ctaTo && (
                <button
                  onClick={() => navigate(ctaTo)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand text-white px-4 py-2 text-sm font-semibold shadow-md shadow-brand-orange-soft/40 hover:opacity-90 transition"
                >
                  <Plus className="w-4 h-4" />
                  {ctaLabel}
                </button>
              )}
              <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-600">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-semibold">OA</div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-slate-700">Equipe</p>
                  <p className="text-[11px] text-slate-500">Interne</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 bg-[#f9fafc] px-4 sm:px-6 py-6">{children}</main>
      </div>
    </div>
  );
};
