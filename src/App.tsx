import { useCallback, useEffect, useRef, useState } from 'react';
import { AiRecommendScreen } from './components/AiRecommendScreen';
import { AppHeader } from './components/AppHeader';
import { DrawScreen } from './components/DrawScreen';
import { EncyclopediaScreen } from './components/EncyclopediaScreen';
import { HomeScreen } from './components/HomeScreen';
import { LadderScreen } from './components/LadderScreen';
import { MapScreen } from './components/MapScreen';
import { ModeHubScreen } from './components/ModeHubScreen';
import {
  OnboardingCompleteScreen,
  OnboardingIntroScreen,
  OnboardingStep1Screen,
  OnboardingStep2Screen,
  OnboardingStep3Screen,
} from './components/OnboardingScreens';
import { RouletteScreen } from './components/RouletteScreen';
import { TastePreferencesScreen } from './components/TastePreferencesScreen';
import { INITIAL_STAMPS } from './data/foodCatalog';
import { AppScreen, StampItem, UserPreferences } from './types/food';

const PREFS_STORAGE_KEY = 'matdogam_preferences_v1';
const STAMPS_STORAGE_KEY = 'matdogam_stamps_v1';
const BOOKMARKS_STORAGE_KEY = 'matdogam_bookmarks_v1';

const DEFAULT_PREFERENCES: UserPreferences = {
  dislikes: [],
  dislikeNone: false,
  allergies: [],
  customAllergies: [],
  allergyNone: false,
  categories: [],
  priorities: [],
  hasCompletedOnboarding: false,
};

function getScreenTitle(screen: AppScreen): string | undefined {
  switch (screen) {
    case 'roulette':
      return '랜덤 룰렛';
    case 'ladder':
      return '사다리타기';
    case 'draw':
      return '제비뽑기';
    case 'ai-recommend':
      return 'AI 추천';
    case 'encyclopedia':
      return '나의 맛도감';
    case 'map':
      return '맛집 지도';
    case 'mode-hub':
      return '추천 방식 선택';
    case 'preferences':
      return '나의 취향';
    default:
      return undefined;
  }
}

export default function App() {
  const [screenHistory, setScreenHistory] = useState<AppScreen[]>(['home']);
  const currentScreen = screenHistory[screenHistory.length - 1];

  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const raw = localStorage.getItem(PREFS_STORAGE_KEY);
      return raw ? { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  const [stamps, setStamps] = useState<StampItem[]>(() => {
    try {
      const raw = localStorage.getItem(STAMPS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_STAMPS;
    } catch {
      return INITIAL_STAMPS;
    }
  });

  const [bookmarkedRestaurants, setBookmarkedRestaurants] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [mapQueryDish, setMapQueryDish] = useState<string>('진한 돈코츠 라멘');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // ignore storage errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(STAMPS_STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      // ignore storage errors
    }
  }, [stamps]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKMARKS_STORAGE_KEY,
        JSON.stringify(bookmarkedRestaurants)
      );
    } catch {
      // ignore storage errors
    }
  }, [bookmarkedRestaurants]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const navigate = useCallback((screen: AppScreen) => {
    setScreenHistory((prev) => {
      if (prev[prev.length - 1] === screen) return prev;
      return [...prev, screen];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    setScreenHistory((prev) => {
      if (prev.length <= 1) return ['home'];
      return prev.slice(0, -1);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
    showToast('취향 설정이 초기화되었습니다.');
  }, [showToast]);

  const handleConfirmDishToEncyclopedia = useCallback(
    (dishName: string, icon: string) => {
      const today = new Date();
      const dateStr = `${today.getFullYear()}.${String(
        today.getMonth() + 1
      ).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')}`;

      setStamps((prev) => {
        const cleaned = prev.map((s) => ({ ...s, isNew: false }));
        const existingIdx = cleaned.findIndex((s) => s.name === dishName);
        if (existingIdx >= 0) {
          const existing = { ...cleaned[existingIdx], isNew: true, date: dateStr };
          const rest = cleaned.filter((_, i) => i !== existingIdx);
          return [existing, ...rest];
        }
        const newStamp: StampItem = {
          id: `custom-${Date.now()}`,
          name: dishName,
          date: dateStr,
          icon,
          bgClass: 'bg-primary-fixed/80',
          textClass: 'text-on-primary-fixed-variant',
          isNew: true,
        };
        return [newStamp, ...cleaned];
      });

      showToast(`'${dishName}' 스탬프가 맛도감에 등록되었어요!`);
    },
    [showToast]
  );

  const handleViewMap = useCallback(
    (dishName?: string) => {
      if (dishName) {
        setMapQueryDish(dishName);
      }
      navigate('map');
    },
    [navigate]
  );

  const handleToggleBookmark = useCallback(
    (restaurantId: string, restaurantName: string) => {
      setBookmarkedRestaurants((prev) => {
        const exists = prev.includes(restaurantId);
        if (exists) {
          showToast(`${restaurantName} 저장을 취소했어요.`);
          return prev.filter((id) => id !== restaurantId);
        }
        showToast(`${restaurantName}을(를) 맛집 도감에 저장했어요!`);
        return [...prev, restaurantId];
      });
    },
    [showToast]
  );

  const handleStartRecommendation = useCallback(() => {
    if (preferences.hasCompletedOnboarding) {
      navigate('mode-hub');
    } else {
      navigate('onboarding-intro');
    }
  }, [preferences.hasCompletedOnboarding, navigate]);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <AppHeader
        currentScreen={currentScreen}
        title={getScreenTitle(currentScreen)}
        onBack={goBack}
        onNavigate={navigate}
        stampCount={stamps.length}
      />

      <main className="flex-1 flex flex-col w-full pb-safe">
        {currentScreen === 'home' && (
          <HomeScreen onStartRecommendation={handleStartRecommendation} />
        )}

        {currentScreen === 'onboarding-intro' && (
          <OnboardingIntroScreen onNext={() => navigate('onboarding-step1')} />
        )}

        {currentScreen === 'onboarding-step1' && (
          <OnboardingStep1Screen
            preferences={preferences}
            onUpdate={updatePreferences}
            onNext={() => navigate('onboarding-step2')}
          />
        )}

        {currentScreen === 'onboarding-step2' && (
          <OnboardingStep2Screen
            preferences={preferences}
            onUpdate={updatePreferences}
            onNext={() => navigate('onboarding-step3')}
          />
        )}

        {currentScreen === 'onboarding-step3' && (
          <OnboardingStep3Screen
            preferences={preferences}
            onUpdate={updatePreferences}
            onComplete={() => navigate('onboarding-complete')}
          />
        )}

        {currentScreen === 'onboarding-complete' && (
          <OnboardingCompleteScreen onGoRecommend={() => navigate('mode-hub')} />
        )}

        {currentScreen === 'mode-hub' && (
          <ModeHubScreen onSelectMode={(screen) => navigate(screen)} />
        )}

        {currentScreen === 'roulette' && (
          <RouletteScreen
            onConfirmDish={handleConfirmDishToEncyclopedia}
            onViewMap={handleViewMap}
            onShowToast={showToast}
          />
        )}

        {currentScreen === 'ladder' && (
          <LadderScreen
            onConfirmDish={handleConfirmDishToEncyclopedia}
            onViewMap={handleViewMap}
            onShowToast={showToast}
          />
        )}

        {currentScreen === 'draw' && (
          <DrawScreen
            onConfirmDish={handleConfirmDishToEncyclopedia}
            onViewMap={handleViewMap}
          />
        )}

        {currentScreen === 'ai-recommend' && (
          <AiRecommendScreen
            preferences={preferences}
            onConfirmDish={handleConfirmDishToEncyclopedia}
            onViewMap={handleViewMap}
            onShowToast={showToast}
          />
        )}

        {currentScreen === 'encyclopedia' && (
          <EncyclopediaScreen
            stamps={stamps}
            onViewMap={handleViewMap}
            onShowToast={showToast}
          />
        )}

        {currentScreen === 'map' && (
          <MapScreen
            queryDish={mapQueryDish}
            bookmarkedIds={bookmarkedRestaurants}
            onToggleBookmark={handleToggleBookmark}
            onShowToast={showToast}
          />
        )}

        {currentScreen === 'preferences' && (
          <TastePreferencesScreen
            preferences={preferences}
            onUpdate={updatePreferences}
            onReset={resetPreferences}
            onGoRecommend={() => navigate('mode-hub')}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Global Interactive Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-full text-[12px] font-semibold shadow-lg flex items-center gap-2 transition-all duration-300 z-50 pointer-events-none whitespace-nowrap max-w-[90vw] truncate ${
          toastMessage
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <span className="material-symbols-outlined text-tertiary-fixed text-[18px]">
          check_circle
        </span>
        <span className="truncate">{toastMessage}</span>
      </div>
    </div>
  );
}
