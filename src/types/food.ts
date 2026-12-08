export type AppScreen =
  | 'home'
  | 'onboarding-intro'
  | 'onboarding-step1'
  | 'onboarding-step2'
  | 'onboarding-step3'
  | 'onboarding-complete'
  | 'mode-hub'
  | 'roulette'
  | 'ladder'
  | 'draw'
  | 'ai-recommend'
  | 'encyclopedia'
  | 'preferences';

export interface UserPreferences {
  dislikes: string[];
  customDislikes: string[];
  dislikeNone: boolean;
  allergies: string[];
  customAllergies: string[];
  allergyNone: boolean;
  categories: string[];
  priorities: string[];
  hasCompletedOnboarding: boolean;
}

export interface StampItem {
  id: string;
  name: string;
  date: string;
  icon: string;
  bgClass: string;
  textClass: string;
  isNew?: boolean;
  category?: string;
}

export interface LockedStampHint {
  id: string;
  hint: string;
  icon: string;
}
