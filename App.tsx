import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';
import { Auth } from './pages/Auth';
import { Analyze } from './pages/Analyze';
import { Dashboard } from './pages/Dashboard';
import { Analyses } from './pages/Analyses';
import { AnalysisDetail } from './pages/AnalysisDetail';
import { NewAnalysis } from './pages/NewAnalysis';
import { Tasks } from './pages/Tasks';
import { Settings } from './pages/Settings';
import { MockDataProvider } from './context/MockDataContext';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MockDataProvider>
        <Routes>
          {/* Landing par défaut */}
          <Route path="/" element={<Landing />} />

          {/* Application interne */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/analyses" element={<Analyses />} />
          <Route path="/analyses/new" element={<NewAnalysis />} />
          <Route path="/analyses/:id" element={<AnalysisDetail />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/analyze" element={<Analyze />} />
          {/* Redirection des routes inconnues vers la landing */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MockDataProvider>
    </BrowserRouter>
  );
};

export default App;