import { AppScreen } from '../types/food';
import { PWAInstallButton } from './PWAInstallButton';

interface AppHeaderProps {
  currentScreen: AppScreen;
  title?: string;
  onBack: () => void;
  onNavigate: (screen: AppScreen) => void;
  onOpenReport: () => void;
  hasSavedPreferences: boolean;
}

export function AppHeader({
  currentScreen,
  title,
  onBack,
  onNavigate,
  onOpenReport,
  hasSavedPreferences,
}: AppHeaderProps) {
  const showBack = currentScreen !== 'home';
  const showReportButton = currentScreen !== 'home';
  const hidePreferencesScreens: AppScreen[] = [
    'onboarding-intro',
    'onboarding-step1',
    'onboarding-step2',
    'onboarding-step3',
    'onboarding-complete',
    'mode-hub',
    'roulette',
    'ladder',
    'draw',
    'ai-recommend',
  ];
  const showPreferencesButton =
    !hidePreferencesScreens.includes(currentScreen) &&
    !(currentScreen === 'home' && !hasSavedPreferences);

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/60 pt-safe">
      <div className="max-w-5xl mx-auto h-16 px-4 sm:px-5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Back + Screen Title */}
        <div className="flex items-center gap-2 min-w-0">
          {showBack ? (
            <button
              type="button"
              aria-label="뒤로가기"
              onClick={onBack}
              className="w-11 h-11 -ml-2 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container hover:scale-105 active:scale-90 transition-all shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]">
                arrow_back_ios_new
              </span>
            </button>
          ) : (
            <div className="w-11 h-11 shrink-0" aria-hidden="true" />
          )}

          {title && (
            <h1 className="text-[19px] sm:text-[20px] font-bold text-on-surface tracking-tight truncate">
              {title}
            </h1>
          )}
        </div>

        {/* Zone 2: Report viewer, Install button & Top-right "취향" button */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {showReportButton && (
            <button
              type="button"
              onClick={onOpenReport}
              className="h-10 sm:h-11 px-3 sm:px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0 border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface-container text-on-surface hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:translate-y-0.5 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">
                description
              </span>
              <span>보고서</span>
            </button>
          )}

          <PWAInstallButton />
          {showPreferencesButton && (
            <button
              type="button"
              onClick={() => onNavigate('preferences')}
              className={`h-10 sm:h-11 px-3.5 sm:px-4 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0 border hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:translate-y-0.5 active:scale-95 ${
                currentScreen === 'preferences'
                  ? 'bg-primary-container text-on-primary-container border-primary-container'
                  : 'bg-surface-container-lowest hover:bg-surface-container text-on-surface border-outline-variant/60'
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
