import React, { createContext, useContext, useMemo, useState } from 'react';
import { analyses as initialAnalyses, runLogs as initialRunLogs, tasks as initialTasks } from '../data/mockData';
import { Analysis, AnalysisStatus, AnalysisType, RunLog, TaskItem } from '../types';

type NewAnalysisInput = {
  url: string;
  title: string;
  type: AnalysisType;
  summary: string;
  signals: string[];
  owner?: string;
};

type MockDataContextType = {
  analyses: Analysis[];
  tasks: TaskItem[];
  runLogs: RunLog[];
  createAnalysis: (input: NewAnalysisInput) => Analysis;
  updateAnalysisStatus: (id: string, status: AnalysisStatus) => void;
  addTask: (task: Omit<TaskItem, 'id'>) => TaskItem;
};

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [analyses, setAnalyses] = useState<Analysis[]>(initialAnalyses);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [runLogs] = useState<RunLog[]>(initialRunLogs);

  const createAnalysis = (input: NewAnalysisInput): Analysis => {
    const newAnalysis: Analysis = {
      id: `A-${Date.now()}`,
      url: input.url,
      title: input.title,
      type: input.type,
      status: 'pending',
      score: 0,
      summary: input.summary || 'Analyse en cours...',
      signals: input.signals.length ? input.signals : ['Recherche en cours'],
      owner: input.owner || 'Équipe',
      createdAt: new Date().toISOString(),
    };
    setAnalyses((prev) => [newAnalysis, ...prev]);
    return newAnalysis;
  };

  const updateAnalysisStatus = (id: string, status: AnalysisStatus) => {
    setAnalyses((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const addTask = (task: Omit<TaskItem, 'id'>): TaskItem => {
    const newTask: TaskItem = { ...task, id: `T-${Date.now()}` };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  };

  const value = useMemo(
    () => ({
      analyses,
      tasks,
      runLogs,
      createAnalysis,
      updateAnalysisStatus,
      addTask,
    }),
    [analyses, tasks, runLogs],
  );

  return <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>;
};

export const useMockData = () => {
  const ctx = useContext(MockDataContext);
  if (!ctx) {
    throw new Error('useMockData must be used within MockDataProvider');
  }
  return ctx;
};
