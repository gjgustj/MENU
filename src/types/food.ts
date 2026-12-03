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
  | 'map'
  | 'preferences';

export interface UserPreferences {
  dislikes: string[];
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

export interface RestaurantSpot {
  id: string;
  name: string;
  shortName: string;
  valueBadge: string;
  rating: number;
  ratingLabel: string;
  distanceMeters: number;
  distanceLabel: string;
  hours: string;
  price: string;
  priceNumeric: number;
  dishKeywords: string[];
  imageUrl: string;
  pinPosition: { top: string; left: string };
}
