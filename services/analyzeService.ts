export type AnalyzeResult = {
  type: 'B2B' | 'B2C';
  summary: string;
  signals: string[];
};

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const guessType = (url: string): 'B2B' | 'B2C' => {
  const lower = url.toLowerCase();
  if (lower.includes('/app') || lower.includes('/workspace') || lower.includes('team') || lower.includes('crm')) {
    return 'B2B';
  }
  return 'B2C';
};

export const analyzeUrl = async (url: string): Promise<AnalyzeResult> => {
  await delay(1200);
  const type = guessType(url);
  const summary =
    type === 'B2B'
      ? "Ton produit semble orienté équipes/pros. Focus sur onboarding clair, sécurité et adoption multi-comptes."
      : "Ton produit parle à l'utilisateur final. Mets en avant l'usage quotidien, la simplicité et les bénéfices personnels.";

  const signals =
    type === 'B2B'
      ? ['Présence de termes “team”, “workspace”', 'Ton orienté efficacité/ROI', 'UX pensée pour plusieurs rôles']
      : ['Langage orienté utilisateur final', 'Promesse “fun/simple/rapide”', 'Onboarding individuel intuitif'];

  return { type, summary, signals };
};

