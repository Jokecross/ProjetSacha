import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-brand rounded-xl text-white font-bold flex items-center justify-center">OA</div>
          <span className="font-bold text-slate-900 text-lg">OrgaNic AI</span>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-slate-600">
          <a href="#pricing" className="hover:text-slate-900 transition-colors">
            Pricing
          </a>
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">
            About
          </a>
          <a href="https://organic-ai.app/blog" className="hover:text-slate-900 transition-colors">
            Blog
          </a>
          <a href="mailto:team@organic-ai.app" className="hover:text-slate-900 transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs text-slate-400">© 2024 OrgaNic AI. Tous droits réservés.</div>
      </div>
    </footer>
  );
};