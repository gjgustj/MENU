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

type AiPhase = 'ready' | 'analyzing' | 'result';

export function AiRecommendScreen({
  preferences,
  onConfirmDish,
}: AiRecommendScreenProps) {
  const [sessionCount, setSessionCount] = useState(0);
  const [phase, setPhase] = useState<AiPhase>('ready');
  const [recommendedDish, setRecommendedDish] =
    useState<RouletteDishTemplate | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const startAnalysis = (nextSessionCount: number) => {
    const picked = pickAiRecommendedDish(
      preferences.categories,
      preferences.priorities,
      nextSessionCount
    );
    setRecommendedDish(picked);
    setPhase('analyzing');

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setPhase('result');
    }, 3000);
  };

  const handleAnalyzeClick = () => {
    startAnalysis(sessionCount);
  };

  const handleRetry = () => {
    const nextCount = sessionCount + 1;
    setSessionCount(nextCount);
    startAnalysis(nextCount);
  };

  const handleConfirmToMap = () => {
    if (!recommendedDish) return;
    onConfirmDish(recommendedDish.name, recommendedDish.icon);
  };

  return (
    <div className="w-full max-w-xl mx-auto px-5 py-8 pb-16 flex-1 flex flex-col items-center justify-center">
      {phase === 'ready' && (
        <div className="w-full max-w-sm flex flex-col items-center text-center gap-8">
          <div className="w-28 h-28 rounded-full bg-primary-fixed border border-primary-fixed-dim/50 flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined icon-filled text-primary text-[52px]">
              psychology_alt
            </span>
          </div>

          <h2 className="text-[24px] sm:text-[26px] font-extrabold text-on-surface leading-snug text-center">
            저장된 나의 취향으로
            <br />
            오늘의 메뉴를 추천해드릴게요
          </h2>

          <button
            type="button"
            onClick={handleAnalyzeClick}
            className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary text-[15px] font-bold shadow-[0_8px_22px_-6px_rgba(236,104,9,0.45)] flex items-center justify-center gap-2 transition-transform duration-150 active:translate-y-[1px] hover:brightness-105"
          >
            <span>분석하기</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      )}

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

      {phase === 'result' && recommendedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-winner-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
        >
          <div className="w-full max-w-sm bg-surface border border-outline-variant rounded-[2.25rem] p-6 shadow-2xl flex flex-col items-center text-center gap-5 relative">
            <h2
              id="ai-winner-title"
              className="text-[26px] font-extrabold text-on-surface tracking-tight pt-2 text-center"
            >
              {recommendedDish.name}
            </h2>

            <div className="w-48 h-48 rounded-[1.75rem] overflow-hidden bg-surface-container shadow-md shrink-0">
              <SafeImage
                src={recommendedDish.imageUrl}
                alt={recommendedDish.name}
                className="w-full h-full object-cover"
                fallbackIcon={recommendedDish.icon}
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[52px] py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all whitespace-nowrap"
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
                className="min-h-[52px] py-3 px-4 rounded-full bg-primary text-on-primary hover:bg-on-primary-container text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all whitespace-nowrap"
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
