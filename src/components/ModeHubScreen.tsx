import { CSSProperties, useEffect, useRef, useState } from 'react';
import modeHubPeekingChefImg from '../assets/images/mode_hub_peeking_chef.png';
import origamiPaperLotImg from '../assets/images/origami_paper_lot.png';
import { AppScreen } from '../types/food';

interface ModeHubScreenProps {
  playIntro?: boolean;
  onSelectMode: (screen: AppScreen) => void;
  onGoPreferences: () => void;
  onGoHome: () => void;
}

const SPOON_MAGIC_BURSTS = [
  { top: '26%', left: '72%', size: 28, color: '#FFD166', tx: '88px', ty: '-72px', rot: '58deg', delay: '430ms', duration: '880ms', kind: 'star' as const },
  { top: '34%', left: '80%', size: 24, color: '#EC6809', tx: '142px', ty: '-44px', rot: '-64deg', delay: '490ms', duration: '900ms', kind: 'star' as const },
  { top: '42%', left: '84%', size: 30, color: '#FFD166', tx: '176px', ty: '6px', rot: '72deg', delay: '540ms', duration: '920ms', kind: 'star' as const },
  { top: '50%', left: '80%', size: 22, color: '#FAA264', tx: '132px', ty: '56px', rot: '-48deg', delay: '590ms', duration: '880ms', kind: 'star' as const },
  { top: '30%', left: '66%', size: 16, color: '#FFF3B0', tx: '58px', ty: '-92px', rot: '40deg', delay: '510ms', duration: '860ms', kind: 'dot' as const },
  { top: '38%', left: '74%', size: 18, color: '#FFF3B0', tx: '112px', ty: '-18px', rot: '30deg', delay: '620ms', duration: '880ms', kind: 'dot' as const },
  { top: '46%', left: '76%', size: 20, color: '#EC6809', tx: '198px', ty: '-26px', rot: '84deg', delay: '670ms', duration: '900ms', kind: 'star' as const },
  { top: '54%', left: '72%', size: 15, color: '#FFD166', tx: '86px', ty: '78px', rot: '-52deg', delay: '710ms', duration: '860ms', kind: 'star' as const },
  { top: '40%', left: '88%', size: 25, color: '#FFD166', tx: '214px', ty: '28px', rot: '66deg', delay: '760ms', duration: '920ms', kind: 'star' as const },
  { top: '33%', left: '86%', size: 14, color: '#FAA264', tx: '164px', ty: '-68px', rot: '45deg', delay: '800ms', duration: '840ms', kind: 'dot' as const },
  { top: '48%', left: '85%', size: 18, color: '#FFF3B0', tx: '148px', ty: '84px', rot: '-42deg', delay: '840ms', duration: '880ms', kind: 'star' as const },
];

export function ModeHubScreen({
  playIntro = true,
  onSelectMode,
  onGoPreferences,
  onGoHome,
}: ModeHubScreenProps) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const shouldAnimateIntro = playIntro && !prefersReducedMotion;

  const [contentVisible, setContentVisible] = useState(!shouldAnimateIntro);
  const [showPeekingOverlay, setShowPeekingOverlay] = useState(shouldAnimateIntro);
  const popTimerRef = useRef<number | null>(null);
  const cleanupTimerRef = useRef<number | null>(null);

  const clearIntroTimers = () => {
    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
      popTimerRef.current = null;
    }
    if (cleanupTimerRef.current !== null) {
      window.clearTimeout(cleanupTimerRef.current);
      cleanupTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearIntroTimers();

    if (!shouldAnimateIntro) {
      setContentVisible(true);
      setShowPeekingOverlay(false);
      return;
    }

    popTimerRef.current = window.setTimeout(() => {
      setContentVisible(true);
    }, 960);

    cleanupTimerRef.current = window.setTimeout(() => {
      setShowPeekingOverlay(false);
    }, 1780);

    return clearIntroTimers;
  }, [shouldAnimateIntro]);

  const handleGoHomeClick = () => {
    clearIntroTimers();
    setShowPeekingOverlay(false);
    onGoHome();
  };

  return (
    <div className="relative w-full h-full max-w-3xl mx-auto px-5 py-4 pb-6 flex flex-col justify-between overflow-hidden">
      {showPeekingOverlay && (
        <div
          aria-hidden="true"
          className="fixed inset-y-0 left-0 z-40 pointer-events-none flex items-center"
        >
          <div className="relative w-[220px] sm:w-[290px] md:w-[320px] aspect-[1195/1316] animate-peeking-chef select-none pointer-events-none">
            <img
              src={modeHubPeekingChefImg}
              alt=""
              className="w-full h-full object-contain drop-shadow-[0_14px_26px_rgba(35,26,20,0.14)] pointer-events-none"
              draggable={false}
            />
            {SPOON_MAGIC_BURSTS.map((sparkle, idx) => (
              <span
                key={idx}
                className="absolute pointer-events-none animate-spoon-burst"
                style={
                  {
                    top: sparkle.top,
                    left: sparkle.left,
                    width: sparkle.size,
                    height: sparkle.size,
                    animationDelay: sparkle.delay,
                    animationDuration: sparkle.duration,
                    filter: `drop-shadow(0 0 7px ${sparkle.color}CC)`,
                    '--tx': sparkle.tx,
                    '--ty': sparkle.ty,
                    '--rot': sparkle.rot,
                  } as CSSProperties
                }
              >
                {sparkle.kind === 'star' ? (
                  <svg viewBox="0 0 24 24" className="w-full h-full" fill={sparkle.color}>
                    <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
                  </svg>
                ) : (
                  <span
                    className="block w-full h-full rounded-full"
                    style={{
                      background: `radial-gradient(circle, #ffffff 0%, ${sparkle.color} 65%, transparent 100%)`,
                    }}
                  />
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      <div
        className={`relative z-10 flex flex-col flex-1 min-h-0 justify-between ${
          contentVisible
            ? shouldAnimateIntro
              ? 'animate-modehub-pop'
              : 'opacity-100'
            : 'opacity-0 pointer-events-none'
        }`}
      >
      <div className="my-auto">
        <div className="flex flex-col mb-5 sm:mb-7 text-center">
          <h2 className="text-[22px] sm:text-[26px] md:text-[30px] font-bold text-on-surface leading-tight tracking-tight text-center">
            어떤 방식으로
            <br />
            오늘의 메뉴를 정해볼까요?
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full">
          {/* 1. 랜덤 룰렛 */}
          <button
            type="button"
            onClick={() => onSelectMode('roulette')}
            className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_10px_28px_-8px_rgba(35,26,20,0.08)] hover:border-primary hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_16px_32px_-8px_rgba(236,104,9,0.22)] border border-outline-variant/60 transition-all duration-150 active:translate-y-0.5 active:scale-95 active:bg-primary-fixed/60 text-left overflow-hidden"
          >
            <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
              <svg
                className="w-16 h-16 animate-[spin_12s_linear_infinite]"
                fill="none"
                viewBox="0 0 100 100"
              >
                <circle cx="50" cy="50" fill="#F9F6EF" r="46" />
                <path d="M50 50L50 4A46 46 0 0 1 96 50Z" fill="#EC6809" />
                <path d="M50 50L96 50A46 46 0 0 1 50 96Z" fill="#FAA264" />
                <path d="M50 50L50 96A46 46 0 0 1 4 50Z" fill="#D6C7B8" />
                <path d="M50 50L4 50A46 46 0 0 1 50 4Z" fill="#FFE4CE" />
                <circle cx="50" cy="50" fill="#FFFFFF" r="14" />
                <circle cx="50" cy="50" fill="#EC6809" r="7" />
              </svg>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                <span className="material-symbols-outlined icon-filled text-primary text-[20px]">
                  restaurant
                </span>
              </div>
            </div>
            <div className="w-full text-center mt-2">
              <h3 className="text-[16px] text-on-surface font-bold leading-tight">
                랜덤 룰렛
              </h3>
            </div>
          </button>

          {/* 2. 사다리타기 */}
          <button
            type="button"
            onClick={() => onSelectMode('ladder')}
            className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_10px_28px_-8px_rgba(35,26,20,0.08)] hover:border-primary hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_16px_32px_-8px_rgba(236,104,9,0.22)] border border-outline-variant/60 transition-all duration-150 active:translate-y-0.5 active:scale-95 active:bg-primary-fixed/60 text-left overflow-hidden"
          >
            <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center p-2 my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
              <svg className="w-14 h-14 overflow-visible" fill="none" stroke="currentColor" viewBox="0 0 60 60">
                <line stroke="#9C8B7A" strokeLinecap="round" strokeWidth="3" x1="14" x2="14" y1="8" y2="52" />
                <line stroke="#9C8B7A" strokeLinecap="round" strokeWidth="3" x1="30" x2="30" y1="8" y2="52" />
                <line stroke="#9C8B7A" strokeLinecap="round" strokeWidth="3" x1="46" x2="46" y1="8" y2="52" />
                <line stroke="#FAA264" strokeLinecap="round" strokeWidth="3" x1="14" x2="30" y1="18" y2="18" />
                <line stroke="#EC6809" strokeLinecap="round" strokeWidth="3" x1="30" x2="46" y1="30" y2="30" />
                <line stroke="#D6C7B8" strokeLinecap="round" strokeWidth="3" x1="14" x2="30" y1="42" y2="42" />
                <circle cx="46" cy="52" fill="#FAA264" r="4.5" />
                <circle cx="14" cy="8" fill="#EC6809" r="4.5" className="animate-ladder-dot" />
              </svg>
            </div>
            <div className="w-full text-center mt-2">
              <h3 className="text-[16px] text-on-surface font-bold leading-tight">
                사다리타기
              </h3>
            </div>
          </button>

          {/* 3. 제비뽑기 */}
          <button
            type="button"
            onClick={() => onSelectMode('draw')}
            className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_10px_28px_-8px_rgba(35,26,20,0.08)] hover:border-primary hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_16px_32px_-8px_rgba(236,104,9,0.22)] border border-outline-variant/60 transition-all duration-150 active:translate-y-0.5 active:scale-95 active:bg-primary-fixed/60 text-left overflow-hidden"
          >
            <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center my-auto shadow-sm group-hover:scale-105 transition-transform duration-200 overflow-hidden p-2">
              <img
                src={origamiPaperLotImg}
                alt="종이 제비"
                className="w-16 h-16 object-contain mix-blend-multiply animate-ai-float"
              />
            </div>
            <div className="w-full text-center mt-2">
              <h3 className="text-[16px] text-on-surface font-bold leading-tight">
                제비뽑기
              </h3>
            </div>
          </button>

          {/* 4. AI 추천 */}
          <button
            type="button"
            onClick={() => onSelectMode('ai-recommend')}
            className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_10px_28px_-8px_rgba(35,26,20,0.08)] hover:border-primary hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_16px_32px_-8px_rgba(236,104,9,0.22)] border border-outline-variant/60 transition-all duration-150 active:translate-y-0.5 active:scale-95 active:bg-primary-fixed/60 text-left overflow-hidden"
          >
            <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EC6809] to-[#FAA264] flex items-center justify-center shadow-sm animate-ai-float">
                <span className="material-symbols-outlined text-white text-[32px]">
                  psychology_alt
                </span>
              </div>
            </div>
            <div className="w-full text-center mt-2">
              <h3 className="text-[16px] text-on-surface font-bold leading-tight">
                AI 추천
              </h3>
            </div>
          </button>
        </div>
      </div>

      <div className="w-full max-w-sm mx-auto pt-4 pb-2 grid grid-cols-2 gap-3 shrink-0">
        <button
          type="button"
          onClick={onGoPreferences}
          className="w-full py-3.5 sm:py-4 px-5 rounded-full bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/60 text-on-surface text-[14px] font-bold shadow-sm flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md active:translate-y-0.5 active:scale-95"
        >
          <span className="material-symbols-outlined icon-filled text-[18px] text-primary">
            tune
          </span>
          <span>취향</span>
        </button>

        <button
          type="button"
          onClick={handleGoHomeClick}
          className="w-full py-3.5 sm:py-4 px-5 rounded-full bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 text-on-surface text-[14px] font-bold shadow-sm flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md active:translate-y-0.5 active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px]">home</span>
          <span>홈으로</span>
        </button>
      </div>
      </div>
    </div>
  );
}
