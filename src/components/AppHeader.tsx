import { AppScreen } from '../types/food';

interface AppHeaderProps {
  currentScreen: AppScreen;
  title?: string;
  onBack: () => void;
  onNavigate: (screen: AppScreen) => void;
  stampCount: number;
  hasSavedPreferences: boolean;
}

export function AppHeader({
  currentScreen,
  title,
  onBack,
  onNavigate,
  stampCount,
  hasSavedPreferences,
}: AppHeaderProps) {
  const showBack = currentScreen !== 'home';
  const isOnboarding = [
    'onboarding-intro',
    'onboarding-step1',
    'onboarding-step2',
    'onboarding-step3',
    'onboarding-complete',
  ].includes(currentScreen);
  const showPreferencesButton =
    !isOnboarding && !(currentScreen === 'home' && !hasSavedPreferences);

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/60 pt-safe">
      <div className="max-w-5xl mx-auto h-16 px-5 flex items-center justify-between gap-4">
        {/* Zone 1: Back + Brand / Screen Title */}
        <div className="flex items-center gap-2 min-w-0">
          {showBack ? (
            <button
              type="button"
              aria-label="뒤로가기"
              onClick={onBack}
              className="w-11 h-11 -ml-2 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container active:translate-y-[1px] transition-all shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]">
                arrow_back_ios_new
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full shadow-sm hover:bg-surface-container transition-colors shrink-0"
            >
              <span className="w-6 h-6 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
                <span className="material-symbols-outlined icon-filled text-[16px]">
                  bakery_dining
                </span>
              </span>
              <span className="text-xs font-semibold text-on-surface whitespace-nowrap">
                음식 추천
              </span>
            </button>
          )}

          {title && (
            <h1 className="text-[20px] font-bold text-on-surface tracking-tight truncate">
              {title}
            </h1>
          )}
        </div>

        {/* Zone 2: Desktop Quick Nav Links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-on-surface-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-primary ${
              currentScreen === 'home' ? 'text-primary font-bold' : ''
            }`}
          >
            홈
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mode-hub')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-primary ${
              ['mode-hub', 'roulette', 'ladder', 'draw', 'ai-recommend'].includes(
                currentScreen
              )
                ? 'text-primary font-bold'
                : ''
            }`}
          >
            추천 게임
          </button>
          <button
            type="button"
            onClick={() => onNavigate('encyclopedia')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-primary ${
              currentScreen === 'encyclopedia' ? 'text-primary font-bold' : ''
            }`}
          >
            맛도감 ({stampCount})
          </button>
        </nav>

        {/* Zone 3: Top-right "취향" button (hidden during onboarding & before first save on home) */}
        <div className="flex items-center gap-2 shrink-0">
          {showPreferencesButton && (
            <button
              type="button"
              onClick={() => onNavigate('preferences')}
              className={`h-11 px-4 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0 border ${
                currentScreen === 'preferences'
                  ? 'bg-primary-container text-on-primary-container border-primary-container'
                  : 'bg-surface-container-lowest hover:bg-surface-container-low text-on-surface border-outline-variant/60'
              }`}
            >
              <span
                className={`material-symbols-outlined icon-filled text-[18px] ${
                  currentScreen === 'preferences'
                    ? 'text-on-primary-container'
                    : 'text-primary'
                }`}
              >
                tune
              </span>
              <span>취향</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
