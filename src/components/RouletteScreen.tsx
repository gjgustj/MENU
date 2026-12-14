import { useMemo, useState } from 'react';
import { buildRouletteItems, getGoogleMapsSearchUrl } from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface RouletteScreenProps {
  preferences: UserPreferences;
  onConfirmDish: (dishName: string, icon: string) => void;
}

function buildSlicePath(startAngle: number, endAngle: number): string {
  const startRad = (startAngle * Math.PI) / 180;
  const endRad = (endAngle * Math.PI) / 180;
  const x1 = 50 + 50 * Math.cos(startRad);
  const y1 = 50 + 50 * Math.sin(startRad);
  const x2 = 50 + 50 * Math.cos(endRad);
  const y2 = 50 + 50 * Math.sin(endRad);
  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;
  return `M 50 50 L ${x1.toFixed(2)} ${y1.toFixed(2)} A 50 50 0 ${largeArcFlag} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

export function RouletteScreen({
  preferences,
  onConfirmDish,
}: RouletteScreenProps) {
  const [mixSeed] = useState(() => Math.random());
  const rouletteItems = useMemo(
    () => buildRouletteItems(preferences.categories, mixSeed),
    [preferences.categories, mixSeed]
  );

  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerIdx, setWinnerIdx] = useState<number | null>(null);
  const [showWinnerModal, setShowWinnerModal] = useState(false);

  const winner =
    winnerIdx !== null && rouletteItems[winnerIdx]
      ? rouletteItems[winnerIdx]
      : null;

  const spinRoulette = () => {
    if (isSpinning || rouletteItems.length === 0) return;
    setShowWinnerModal(false);
    setIsSpinning(true);

    const targetIndex = Math.floor(Math.random() * rouletteItems.length);
    const chosenItem = rouletteItems[targetIndex];
    const desiredModulo = (360 - chosenItem.centerAngle) % 360;
    const fullSpins = 360 * (5 + Math.floor(Math.random() * 3));
    const currentModulo = rotation % 360;
    const additionalRotation =
      desiredModulo >= currentModulo
        ? desiredModulo - currentModulo
        : 360 - (currentModulo - desiredModulo);

    setRotation((prev) => prev + fullSpins + additionalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWinnerIdx(targetIndex);
      setShowWinnerModal(true);
    }, 4500);
  };

  const handleRetryFromModal = () => {
    setShowWinnerModal(false);
    setWinnerIdx(null);
    spinRoulette();
  };

  const handleConfirmToMap = () => {
    if (!winner) return;
    onConfirmDish(winner.name, winner.icon);
    setShowWinnerModal(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto h-full px-5 py-3 pb-6 flex flex-col items-center justify-center overflow-hidden">
      {/* Roulette Wheel Stage */}
      <section className="relative flex flex-col items-center justify-center w-full max-w-md">
        <div className="absolute w-72 h-72 rounded-full bg-primary-container/20 blur-2xl pointer-events-none -z-10" />

        {/* Pointer Needle */}
        <div className="relative z-20 flex flex-col items-center -mb-3 drop-shadow-md">
          <div
            className="w-6 h-7 bg-secondary flex items-center justify-center"
            style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          >
            <span className="material-symbols-outlined text-on-secondary text-[18px] -mt-1">
              arrow_drop_down
            </span>
          </div>
          <div className="w-2.5 h-2.5 rounded-full bg-primary -mt-1 shadow-sm" />
        </div>

        {/* Outer Rim */}
        <div className="relative w-[min(80vw,310px)] h-[min(80vw,310px)] sm:w-[340px] sm:h-[340px] p-2 rounded-full bg-surface-container border border-outline-variant shadow-[0_14px_34px_-10px_rgba(35,26,20,0.16)] flex items-center justify-center">
          <div className="absolute inset-1.5 rounded-full border border-dashed border-outline/40 pointer-events-none" />

          {/* Rotating Wheel Disc */}
          <div
            className="relative w-full h-full rounded-full overflow-hidden shadow-inner will-change-transform"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: 'transform 4500ms cubic-bezier(0.15, 0.9, 0.25, 1)',
            }}
          >
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {rouletteItems.map((item) => (
                <path
                  key={`${item.categoryId}-${item.name}`}
                  d={buildSlicePath(item.startAngle, item.endAngle)}
                  fill={item.fill}
                />
              ))}
            </svg>

            {rouletteItems.map((item) => (
              <div
                key={`${item.categoryId}-${item.name}-label`}
                className="absolute inset-0 flex items-start justify-center pt-4 sm:pt-5 pointer-events-none"
                style={{ transform: `rotate(${item.centerAngle}deg)` }}
              >
                <div className={`flex flex-col items-center gap-1 ${item.textColorClass}`}>
                  <span className="text-[44px] sm:text-[48px] leading-none drop-shadow-sm">
                    {item.emoji}
                  </span>
                  <span className="text-[12px] font-extrabold tracking-tight whitespace-nowrap">
                    {item.shortLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Center Hub SPIN Button */}
          <button
            type="button"
            disabled={isSpinning}
            onClick={spinRoulette}
            className="absolute z-30 w-20 h-20 rounded-full bg-primary text-on-primary flex flex-col items-center justify-center shadow-lg hover:scale-105 hover:brightness-110 active:scale-90 transition-all select-none group disabled:opacity-90"
          >
            <span
              className={`material-symbols-outlined text-[22px] transition-transform ${
                isSpinning ? 'animate-spin' : 'group-hover:rotate-45'
              }`}
            >
              autorenew
            </span>
            <span className="text-[12px] font-semibold tracking-wider">
              {isSpinning ? '회전 중' : '돌리기'}
            </span>
          </button>
        </div>

        {/* Status Bar */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low rounded-full px-5 py-2.5 shadow-sm">
          <span
            className={`material-symbols-outlined text-[16px] text-primary ${
              isSpinning ? 'animate-spin' : ''
            }`}
          >
            {isSpinning ? 'progress_activity' : 'touch_app'}
          </span>
          <span>
            {isSpinning
              ? '행운의 룰렛이 신나게 회전하고 있어요...'
              : '가운데 돌리기 버튼을 눌러 오늘의 메뉴를 정해보세요!'}
          </span>
        </div>
      </section>

      {/* Large Winner Popup Modal */}
      {showWinnerModal && winner && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="roulette-winner-title"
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
              id="roulette-winner-title"
              className="text-[26px] font-extrabold text-on-surface tracking-tight pt-3 px-10"
            >
              {winner.name} 당첨!
            </h2>

            <div className="w-40 h-40 rounded-none overflow-hidden bg-surface-container shadow-md shrink-0">
              <SafeImage
                src={winner.imageUrl}
                alt={winner.name}
                className="w-full h-full object-cover"
                fallbackIcon={winner.icon}
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={handleRetryFromModal}
                className="min-h-[52px] py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0.5 active:scale-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  replay
                </span>
                <span>다시</span>
              </button>

              <a
                href={getGoogleMapsSearchUrl(winner.name)}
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
