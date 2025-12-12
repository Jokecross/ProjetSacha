import React from 'react';
import { Hero } from '../components/Hero';
import { ProblemSolution } from '../components/ProblemSolution';
import { HowItWorks } from '../components/HowItWorks';
import { Features } from '../components/Features';
import { Evolution } from '../components/Evolution';
import { Pricing } from '../components/Pricing';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

const Navbar: React.FC = () => (
  <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
    <div className="pointer-events-auto inline-flex items-center gap-4 px-4 sm:px-6 py-3 rounded-full bg-white/90 backdrop-blur border border-slate-200 shadow-lg shadow-slate-200/50">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 bg-gradient-brand rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
          OA
        </div>
        <span className="font-bold text-slate-900 tracking-tight hidden sm:inline">OrgaNic AI</span>
      </div>
      <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600">
        <a href="#how-it-works" className="hover:text-slate-900 transition-colors">
          Comment ça marche
        </a>
        <a href="#pricing" className="hover:text-slate-900 transition-colors">
          Tarifs
        </a>
        <a href="#faq" className="hover:text-slate-900 transition-colors">
          FAQ
        </a>
      </div>
      <a
        href="/auth"
        className="px-4 py-2 rounded-full border border-slate-200 text-slate-800 text-sm font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors"
      >
        Connexion
      </a>
    </div>
  </nav>
);

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Features />
        <Evolution />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Landing;

