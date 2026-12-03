import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LADDER_DESTINATIONS, LADDER_PLAYERS } from '../data/foodCatalog';

interface Rung {
  col: number;
  y: number;
}

interface LadderScreenProps {
  onConfirmDish: (dishName: string, icon: string) => void;
  onViewMap: (dishName: string) => void;
  onShowToast: (msg: string) => void;
}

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
  onConfirmDish,
  onViewMap,
  onShowToast,
}: LadderScreenProps) {
  const [playerCount, setPlayerCount] = useState(4);
  const [rungs, setRungs] = useState<Rung[]>(() => generateRandomRungs(4));
  const [activePlayerIdx, setActivePlayerIdx] = useState<number | null>(null);
  const [finishedCol, setFinishedCol] = useState<number | null>(null);
  const [isTracing, setIsTracing] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [walkerPos, setWalkerPos] = useState<{ x: number; y: number } | null>(null);
  const [isSaved, setIsSaved] = useState(false);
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

  const colStep = svgWidth / (playerCount + 1);
  const colX = useCallback((col: number) => colStep * (col + 1), [colStep]);

  const activePlayers = useMemo(
    () => LADDER_PLAYERS.slice(0, playerCount),
    [playerCount]
  );
  const activeDestinations = useMemo(
    () => LADDER_DESTINATIONS.slice(0, playerCount),
    [playerCount]
  );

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
    setIsTracing(false);
    setIsSaved(false);
  };

  const handleCountChange = (count: number) => {
    if (isTracing) return;
    clearTrace();
    setActivePlayerIdx(null);
    setPlayerCount(count);
    setRungs(generateRandomRungs(count));
  };

  const handleShuffle = () => {
    if (isTracing) return;
    setIsShuffling(true);
    setTimeout(() => setIsShuffling(false), 400);
    clearTrace();
    setActivePlayerIdx(null);
    setRungs(generateRandomRungs(playerCount));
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
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  };

  const resultDest =
    finishedCol !== null ? activeDestinations[finishedCol] : null;
  const resultPlayer =
    activePlayerIdx !== null ? activePlayers[activePlayerIdx] : null;

  const handleConfirm = () => {
    if (!resultDest) {
      onShowToast('출발할 캐릭터를 먼저 선택해 주세요!');
      return;
    }
    setIsSaved(true);
    onConfirmDish(resultDest.title, resultDest.icon);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-5 py-4 pb-12 flex flex-col gap-4">
      {/* Controls Panel */}
      <div className="flex items-center justify-between gap-2 bg-surface-container-low p-2 rounded-full shadow-sm">
        <div className="flex items-center gap-1 bg-surface rounded-full p-1 shadow-inner">
          {[2, 3, 4].map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => handleCountChange(cnt)}
              className={`min-h-[36px] px-3.5 py-1 rounded-full text-[12px] transition-all tabular-nums ${
                playerCount === cnt
                  ? 'bg-primary-container text-on-primary-container font-bold shadow-sm'
                  : 'text-on-surface-variant font-semibold hover:text-on-surface'
              }`}
            >
              {cnt}명
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleShuffle}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-highest hover:bg-surface-variant active:translate-y-[1px] text-on-surface text-[12px] font-semibold transition-all shadow-sm"
        >
          <span
            className={`material-symbols-outlined text-[18px] text-primary ${
              isShuffling ? 'animate-spin' : ''
            }`}
          >
            shuffle
          </span>
          <span>사다리 섞기</span>
        </button>
      </div>

      {/* Game Arena Card */}
      <div className="bg-surface-container-lowest rounded-[2rem] p-4 shadow-md relative flex flex-col items-center">
        {/* Top Player Nodes */}
        <div className="w-full flex justify-around items-end pb-3 z-10">
          {activePlayers.map((player, idx) => {
            const isActive = activePlayerIdx === idx;
            return (
              <button
                key={player.id}
                type="button"
                onClick={() => startClimb(idx)}
                className={`flex flex-col items-center gap-1 transition-transform active:scale-95 min-w-[48px] ${
                  isActive ? 'scale-105' : ''
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-secondary text-on-secondary ring-4 ring-secondary/20 shadow-md'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface shadow-sm'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {player.icon}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-bold ${
                    isActive ? 'text-secondary' : 'text-on-surface-variant'
                  }`}
                >
                  {player.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ladder SVG Canvas */}
        <div
          ref={svgContainerRef}
          className="relative w-full h-[320px] my-1 flex items-center justify-center"
        >
          <svg className="w-full h-full overflow-visible">
            {Array.from({ length: playerCount }).map((_, c) => (
              <line
                key={`pole-${c}`}
                x1={colX(c)}
                y1={0}
                x2={colX(c)}
                y2={svgHeight}
                stroke="#D6C3B0"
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
                stroke="#EBA239"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}

            <path
              ref={tracerPathRef}
              fill="none"
              stroke="#A33C35"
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

        {/* Bottom Food Destinations */}
        <div className="w-full flex justify-around items-start pt-3 z-10">
          {activeDestinations.map((dest, idx) => {
            const isWinner = finishedCol === idx;
            return (
              <div
                key={dest.id}
                className="flex flex-col items-center gap-1 transition-all duration-300 min-w-[60px]"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isWinner
                      ? 'bg-secondary text-on-secondary shadow-lg scale-110'
                      : 'bg-surface-container text-primary shadow-sm'
                  }`}
                >
                  <span className="material-symbols-outlined text-[22px]">
                    {dest.icon}
                  </span>
                </div>
                <span className="text-[11px] text-on-surface font-bold text-center max-w-[70px] truncate">
                  {dest.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Realtime Result Card */}
      {resultDest && resultPlayer && (
        <div className="bg-surface-container-high rounded-[2rem] p-4 shadow-sm transition-all">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary-container shrink-0 shadow-sm flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined icon-filled text-[30px]">
                {resultDest.icon}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-secondary">
                  {resultPlayer.name}의 점심
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-tertiary">결과 도착!</span>
              </div>
              <h3 className="text-[20px] font-bold text-on-surface truncate mt-0.5">
                {resultDest.title}
              </h3>
              <p className="text-[12px] text-on-surface-variant truncate">
                {resultDest.desc}
              </p>
            </div>
            <button
              type="button"
              onClick={handleConfirm}
              title="도감에 기록하기"
              className={`w-11 h-11 rounded-full flex items-center justify-center shadow-sm active:translate-y-[1px] transition-all shrink-0 ${
                isSaved
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-primary-container hover:bg-primary-fixed text-on-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isSaved ? 'bookmark_added' : 'bookmark_add'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          disabled={isTracing}
          onClick={handleShuffle}
          className="w-full h-14 rounded-full bg-secondary hover:bg-secondary/90 active:translate-y-[1px] text-on-secondary text-[14px] font-bold flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <span className="material-symbols-outlined text-[22px]">replay</span>
          <span>사다리 다시 타기</span>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleConfirm}
            className={`w-full h-12 rounded-full active:translate-y-[1px] text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
              isSaved
                ? 'bg-tertiary-container text-on-tertiary-container'
                : 'bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary'
            }`}
          >
            <span className="material-symbols-outlined icon-filled text-[20px]">
              {isSaved ? 'done_all' : 'check_circle'}
            </span>
            <span>
              {isSaved && resultDest
                ? `${resultDest.title} 확정 완료!`
                : '결과 확정하기'}
            </span>
          </button>

          {resultDest && (
            <button
              type="button"
              onClick={() => onViewMap(resultDest.title)}
              className="w-full h-12 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined icon-filled text-[20px] text-primary">
                map
              </span>
              <span>주변 맛집 지도 보기</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
