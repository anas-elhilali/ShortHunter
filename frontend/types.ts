
export interface YTChannel {
  id: string;
  name: string;
  handle: string;
  category: string;
  subscribers: string;
  monthlyViews: string;
  growthRate: number; // percentage
  topShortViews: string;
  avgShortDuration: string;
  estimatedEarnings: string;
  description: string;
  avatar: string;
}

export enum TabType {
  DASHBOARD = 'DASHBOARD',
  EXPLORER = 'EXPLORER', // This is the Channel Explorer
  SHORTS_EXPLORER = 'SHORTS_EXPLORER', // New: Explore trending short concepts
  SIMILAR = 'SIMILAR'
}

export interface NicheSuggestion {
  id: string;
  name: string;
  category: string;
  description: string;
  saturation: 'Low' | 'Medium' | 'High';
  growthPotential: number; // 1-100
  monetizationRating: number; // 1-100
  targetAudience: string;
  exampleHook: string;
}

export interface ShortsBlueprint {
  concept: string;
  viralTrigger: string;
  visualStyle: string;
  estimatedReach: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface ContentIdea {
  title: string;
  estimatedDuration: string;
  hook: string;
  scriptOutline: string[];
  tags: string[];
}

export interface AppState {
  currentTab: TabType;
  savedNiches: NicheSuggestion[];
  loading: boolean;
  error: string | null;
}
