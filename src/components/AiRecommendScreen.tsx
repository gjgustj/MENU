import { useEffect, useRef, useState } from 'react';
import {
  getGoogleMapsSearchUrl,
  pickAiRecommendedDish,
  RouletteDishTemplate,
} from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface AiRecommendScreenProps {
  preferences: UserPreferences;
  onConfirmDish: (dishName: string, icon: string) => void;
}

type AiPhase = 'analyzing' | 'result';

export function AiRecommendScreen({
  preferences,
  onConfirmDish,
}: AiRecommendScreenProps) {
  const [sessionCount, setSessionCount] = useState(0);
  const [phase, setPhase] = useState<AiPhase>('analyzing');
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [recommendedDish, setRecommendedDish] =
    useState<RouletteDishTemplate | null>(null);

  const timerRef = useRef<number | null>(null);

  const startAnalysis = (nextSessionCount: number) => {
    const picked = pickAiRecommendedDish(
      preferences.categories,
      preferences.priorities,
      nextSessionCount
    );
    setRecommendedDish(picked);
    setPhase('analyzing');
    setShowWinnerModal(false);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPhase('result');
      setShowWinnerModal(true);
    }, 3000);
  };

  useEffect(() => {
    const picked = pickAiRecommendedDish(
      preferences.categories,
      preferences.priorities,
      0
    );
    setRecommendedDish(picked);
    setPhase('analyzing');
    setShowWinnerModal(false);

    const id = window.setTimeout(() => {
      setPhase('result');
      setShowWinnerModal(true);
    }, 3000);
    timerRef.current = id;

    return () => {
      window.clearTimeout(id);
    };
    // Run initial analysis immediately on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetry = () => {
    const nextCount = sessionCount + 1;
    setSessionCount(nextCount);
    startAnalysis(nextCount);
  };

  const handleConfirmToMap = () => {
    if (!recommendedDish) return;
    onConfirmDish(recommendedDish.name, recommendedDish.icon);
    setShowWinnerModal(false);
  };

  return (
    <div className="w-full max-w-xl mx-auto h-full px-5 py-4 pb-8 flex flex-col items-center justify-center overflow-hidden">
      {phase === 'analyzing' && (
        <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
          <div className="w-32 h-32 rounded-full bg-primary-fixed border border-primary-fixed-dim/50 flex items-center justify-center gap-3 shadow-sm">
            {/* Moving Fork */}
            <svg
              viewBox="0 0 48 96"
              className="w-11 h-20 text-primary animate-fork-dance"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 8V34C15 41 19 46 24 47V88"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 8V34"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M33 8V34C33 41 29 46 24 47"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Moving Spoon */}
            <svg
              viewBox="0 0 48 96"
              className="w-11 h-20 text-[#FAA264] animate-spoon-dance"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="24"
                cy="24"
                rx="11"
                ry="16"
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="4.5"
              />
              <path
                d="M24 40V88"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <p className="text-[24px] font-extrabold text-on-surface tracking-tight text-center">
            취향 분석 중...
          </p>
        </div>
      )}

      {phase === 'result' && !showWinnerModal && (
        <div className="w-full max-w-sm flex flex-col items-center justify-center gap-8 py-12 text-center">
          <div className="w-32 h-32 rounded-full bg-primary-fixed border border-primary-fixed-dim/50 flex items-center justify-center gap-3 shadow-sm">
            <svg
              viewBox="0 0 48 96"
              className="w-11 h-20 text-primary"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M15 8V34C15 41 19 46 24 47V88"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 8V34"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M33 8V34C33 41 29 46 24 47"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <svg
              viewBox="0 0 48 96"
              className="w-11 h-20 text-[#FAA264]"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="24"
                cy="24"
                rx="11"
                ry="16"
                fill="currentColor"
                fillOpacity="0.25"
                stroke="currentColor"
                strokeWidth="4.5"
              />
              <path
                d="M24 40V88"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            className="w-full max-w-xs h-14 rounded-full bg-primary-container text-on-primary hover:brightness-110 text-[15px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_22px_-6px_rgba(236,104,9,0.45)] hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg active:translate-y-0.5 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined icon-filled text-[20px]">
              auto_awesome
            </span>
            <span>AI에게 추천받기</span>
          </button>
        </div>
      )}

      {phase === 'result' && recommendedDish && showWinnerModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-winner-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowWinnerModal(false)}
        >
          <div
            className="w-full max-w-sm bg-surface border border-outline-variant rounded-[2.25rem] p-7 shadow-2xl flex flex-col items-center text-center gap-7 relative animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="창 닫기"
              onClick={(e) => {
                e.stopPropagation();
                setShowWinnerModal(false);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center transition-colors z-30"
            >
              <span className="material-symbols-outlined text-[20px] pointer-events-none">
                close
              </span>
            </button>

            <h2
              id="ai-winner-title"
              className="text-[26px] font-extrabold text-on-surface tracking-tight pt-3 px-10 text-center"
            >
              {recommendedDish.name}
            </h2>

            <div className="w-40 h-40 rounded-none overflow-hidden bg-surface-container shadow-md shrink-0">
              <SafeImage
                src={recommendedDish.imageUrl}
                alt={recommendedDish.name}
                className="w-full h-full object-cover"
                fallbackIcon={recommendedDish.icon}
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[52px] py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0.5 active:scale-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  replay
                </span>
                <span>다시</span>
              </button>

              <a
                href={getGoogleMapsSearchUrl(recommendedDish.name)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmToMap}
                className="min-h-[52px] py-3 px-4 rounded-full bg-primary text-on-primary hover:brightness-110 text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-md hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-lg active:translate-y-0.5 active:scale-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                <span>메뉴 결정</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
