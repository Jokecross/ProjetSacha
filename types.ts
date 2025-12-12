import { LucideIcon } from 'lucide-react';

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  colSpan?: number;
}

export interface StepProps {
  number: string;
  title: string;
  description: string;
  details: string[];
}

// Types internes pour l'application
export type AnalysisType = 'B2B' | 'B2C';

export type AnalysisStatus = 'success' | 'pending' | 'running' | 'error';

export interface Analysis {
  id: string;
  url: string;
  title: string;
  type: AnalysisType;
  status: AnalysisStatus;
  score: number;
  summary: string;
  signals: string[];
  owner: string;
  createdAt: string;
}

export interface RunLog {
  id: string;
  analysisId: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  timestamp: string;
}

export interface TaskItem {
  id: string;
  analysisId?: string;
  title: string;
  status: 'todo' | 'doing' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  dueDate?: string;
  type: 'content' | 'action' | 'fix';
  channel?: string;
}

export interface Metric {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
}