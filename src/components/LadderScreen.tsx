import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildLadderItems, getGoogleMapsSearchUrl } from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface Rung {
  col: number;
  y: number;
}

interface LadderScreenProps {
  preferences: UserPreferences;
  onConfirmDish: (dishName: string, icon: string) => void;
}

const PLAYER_COUNT = 4;

function generateRandomRungs(playerCount: number): Rung[] {
  const nextRungs: Rung[] = [];
  const minRungsPerGap = 3;
  const maxRungsPerGap = 5;

  for (let c = 0; c < playerCount - 1; c++) {
    const count =
      Math.floor(Math.random() * (maxRungsPerGap - minRungsPerGap + 1)) +
      minRungsPerGap;
    const step = 0.85 / (count + 1);
    for (let i = 1; i <= count; i++) {
      const jitter = (Math.random() - 0.5) * 0.08;
      const y = Math.min(0.92, Math.max(0.08, 0.08 + i * step + jitter));
      const conflict = nextRungs.find(
        (r) => r.col === c - 1 && Math.abs(r.y - y) < 0.045
      );
      if (!conflict) {
        nextRungs.push({ col: c, y });
      }
    }
  }
  return nextRungs;
}

export function LadderScreen({
  preferences,
  onConfirmDish,
}: LadderScreenProps) {
  const [mixSeed, setMixSeed] = useState(() => Math.random());
  const destinations = useMemo(
    () => buildLadderItems(preferences.categories, mixSeed),
    [preferences.categories, mixSeed]
  );

  const [rungs, setRungs] = useState<Rung[]>(() => generateRandomRungs(PLAYER_COUNT));
  const [activePlayerIdx, setActivePlayerIdx] = useState<number | null>(null);
  const [finishedCol, setFinishedCol] = useState<number | null>(null);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [isTracing, setIsTracing] = useState(false);
  const [walkerPos, setWalkerPos] = useState<{ x: number; y: number } | null>(null);
  const [svgWidth, setSvgWidth] = useState(318);

  const svgContainerRef = useRef<HTMLDivElement | null>(null);
  const tracerPathRef = useRef<SVGPathElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const svgHeight = 320;

  useEffect(() => {
    const el = svgContainerRef.current;
    if (!el) return;
    const updateSize = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setSvgWidth(w);
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const colStep = svgWidth / (PLAYER_COUNT + 1);
  const colX = useCallback((col: number) => colStep * (col + 1), [colStep]);

  const clearTrace = () => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (tracerPathRef.current) {
      tracerPathRef.current.setAttribute('d', '');
      tracerPathRef.current.style.strokeDasharray = '';
      tracerPathRef.current.style.strokeDashoffset = '';
    }
    setWalkerPos(null);
    setFinishedCol(null);
    setShowWinnerModal(false);
    setIsTracing(false);
  };

  const handleResetAndShuffle = () => {
    if (isTracing) return;
    clearTrace();
    setActivePlayerIdx(null);
    setRungs(generateRandomRungs(PLAYER_COUNT));
    setMixSeed(Math.random());
  };

  const startClimb = (playerIdx: number) => {
    if (isTracing) return;
    clearTrace();
    setActivePlayerIdx(playerIdx);
    setIsTracing(true);

    let currentCol = playerIdx;
    let currentY = 0;
    const points: Array<{ x: number; y: number }> = [
      { x: colX(currentCol), y: 0 },
    ];

    const sortedRungs = [...rungs].sort((a, b) => a.y - b.y);
    sortedRungs.forEach((rung) => {
      const rungY = rung.y * svgHeight;
      if (rungY < currentY) return;
      if (rung.col === currentCol) {
        points.push({ x: colX(currentCol), y: rungY });
        currentCol += 1;
        points.push({ x: colX(currentCol), y: rungY });
        currentY = rungY;
      } else if (rung.col + 1 === currentCol) {
        points.push({ x: colX(currentCol), y: rungY });
        currentCol -= 1;
        points.push({ x: colX(currentCol), y: rungY });
        currentY = rungY;
      }
    });
    points.push({ x: colX(currentCol), y: svgHeight });
    const finalCol = currentCol;

    const pathEl = tracerPathRef.current;
    if (!pathEl) {
      setIsTracing(false);
      setFinishedCol(finalCol);
      setShowWinnerModal(true);
      return;
    }

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    pathEl.setAttribute('d', d);

    const totalLength = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLength}`;
    pathEl.style.strokeDashoffset = `${totalLength}`;
    setWalkerPos(points[0]);

    let startTime: number | null = null;
    const duration = 1350;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentLen = totalLength * progress;

      pathEl.style.strokeDashoffset = `${totalLength - currentLen}`;
      const pt = pathEl.getPointAtLength(currentLen);
      setWalkerPos({ x: pt.x, y: pt.y });

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setIsTracing(false);
        setWalkerPos(null);
        setFinishedCol(finalCol);
        setShowWinnerModal(true);
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  const isRevealed = finishedCol !== null;
  const resultDest =
    finishedCol !== null && destinations[finishedCol]
      ? destinations[finishedCol]
      : null;

  const handleConfirmToMap = () => {
    if (!resultDest) return;
    onConfirmDish(resultDest.name, 'restaurant');
    setShowWinnerModal(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto h-full px-5 py-3 pb-6 flex flex-col justify-between gap-3 overflow-hidden">
      {/* Game Arena Card */}
      <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-[2rem] p-3.5 sm:p-4 shadow-[0_10px_28px_-8px_rgba(35,26,20,0.08)] relative flex-1 min-h-0 flex flex-col items-center justify-between">
        {/* Top Number Nodes (1, 2, 3, 4) */}
        <div className="w-full flex justify-around items-center pb-2 z-10 shrink-0">
          {[1, 2, 3, 4].map((num, idx) => {
            const isActive = activePlayerIdx === idx;
            return (
              <button
                key={num}
                type="button"
                onClick={() => startClimb(idx)}
                className={`flex items-center justify-center transition-all duration-150 hover:-translate-y-0.5 hover:scale-110 active:translate-y-0.5 active:scale-90 min-w-[48px] ${
                  isActive ? 'scale-105' : ''
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all text-[15px] sm:text-[16px] font-extrabold tabular-nums ${
                    isActive
                      ? 'bg-secondary text-on-secondary ring-4 ring-secondary/20 shadow-md'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm'
                  }`}
                >
                  {num}
                </div>
              </button>
            );
          })}
        </div>

        {/* Ladder SVG Canvas */}
        <div
          ref={svgContainerRef}
          className="relative w-full flex-1 min-h-[200px] max-h-[320px] my-1 flex items-center justify-center"
        >
          <svg className="w-full h-full overflow-visible">
            {Array.from({ length: PLAYER_COUNT }).map((_, c) => (
              <line
                key={`pole-${c}`}
                x1={colX(c)}
                y1={0}
                x2={colX(c)}
                y2={svgHeight}
                stroke="#D6C7B8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}

            {rungs.map((r, i) => (
              <line
                key={`rung-${i}`}
                x1={colX(r.col)}
                y1={r.y * svgHeight}
                x2={colX(r.col + 1)}
                y2={r.y * svgHeight}
                stroke="#FAA264"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}

            <path
              ref={tracerPathRef}
              fill="none"
              stroke="#EC6809"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {walkerPos && (
            <div
              className="absolute top-0 left-0 w-8 h-8 rounded-full bg-secondary text-on-secondary shadow-lg -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none z-30"
              style={{
                transform: `translate(${walkerPos.x}px, ${walkerPos.y}px)`,
              }}
            >
              <span className="material-symbols-outlined text-[18px] animate-bounce">
                arrow_downward
              </span>
            </div>
          )}
        </div>

        {/* Bottom Food Destinations (Always fork & spoon icon; names hidden until revealed) */}
        <div className="w-full flex justify-around items-start pt-3 z-10">
          {destinations.map((dest, idx) => {
            const isWinner = finishedCol === idx;
            return (
              <div
                key={`${dest.categoryId}-${dest.name}-${idx}`}
                className="flex flex-col items-center gap-1 transition-all duration-300 min-w-[60px]"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isWinner
                      ? 'bg-secondary text-on-secondary shadow-lg scale-110'
                      : 'bg-surface-container text-primary shadow-sm'
                  }`}
                >
                  <span className="material-symbols-outlined icon-filled text-[22px]">
                    restaurant
                  </span>
                </div>
                <span
                  className={`text-[11px] font-bold text-center max-w-[76px] truncate transition-all ${
                    isRevealed
                      ? isWinner
                        ? 'text-secondary'
                        : 'text-on-surface'
                      : 'text-on-surface-variant/60 tracking-widest'
                  }`}
                >
                  {isRevealed ? dest.name : '???'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Retry Action Button */}
      <div className="pt-1">
        <button
          type="button"
          disabled={isTracing}
          onClick={handleResetAndShuffle}
          className="w-full h-14 rounded-full bg-primary-container hover:brightness-110 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_14px_28px_-6px_rgba(236,104,9,0.52)] active:translate-y-0.5 active:scale-95 text-on-primary text-[14px] font-bold flex items-center justify-center gap-2 shadow-[0_8px_22px_-6px_rgba(236,104,9,0.4)] transition-all"
        >
          <span className="material-symbols-outlined text-[22px]">replay</span>
          <span>사다리 섞기</span>
        </button>
      </div>

      {/* Large Winner Popup Modal */}
      {showWinnerModal && resultDest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ladder-winner-title"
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
              id="ladder-winner-title"
              className="text-[26px] font-extrabold text-on-surface tracking-tight pt-3 px-10"
            >
              {resultDest.name} 당첨!
            </h2>

            <div className="w-40 h-40 rounded-none overflow-hidden bg-surface-container shadow-md shrink-0">
              <SafeImage
                src={resultDest.imageUrl}
                alt={resultDest.name}
                className="w-full h-full object-cover"
                fallbackIcon={resultDest.icon}
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndShuffle}
                className="min-h-[52px] py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0.5 active:scale-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  replay
                </span>
                <span>다시</span>
              </button>

              <a
                href={getGoogleMapsSearchUrl(resultDest.name)}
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
