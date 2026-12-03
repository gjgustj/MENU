import { useState } from 'react';
import { ROULETTE_MENU_ITEMS } from '../data/foodCatalog';
import { SafeImage } from './SafeImage';

interface RouletteScreenProps {
  onConfirmDish: (dishName: string, icon: string) => void;
  onViewMap: (dishName: string) => void;
  onShowToast: (msg: string) => void;
}

export function RouletteScreen({
  onConfirmDish,
  onViewMap,
  onShowToast,
}: RouletteScreenProps) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerIdx, setWinnerIdx] = useState<number | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  const winner = winnerIdx !== null ? ROULETTE_MENU_ITEMS[winnerIdx] : null;

  const spinRoulette = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setIsSaved(false);

    const targetIndex = Math.floor(Math.random() * ROULETTE_MENU_ITEMS.length);
    const chosenItem = ROULETTE_MENU_ITEMS[targetIndex];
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
      onShowToast(`'${chosenItem.name}' 당첨! 완벽한 선택이에요.`);
    }, 4500);
  };

  const resetRoulette = () => {
    if (isSpinning) return;
    setRotation((prev) => prev + (360 - (prev % 360)));
    setWinnerIdx(null);
    setIsSaved(false);
    onShowToast('룰렛이 리셋되었습니다! 다시 돌려보세요.');
  };

  const handleConfirm = () => {
    if (!winner) {
      spinRoulette();
      return;
    }
    setIsSaved(true);
    onConfirmDish(winner.name, winner.icon);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-5 py-4 pb-12 flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Center: Roulette Wheel Stage */}
        <section className="lg:col-span-6 relative my-2 flex flex-col items-center justify-center">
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
          <div className="relative w-[304px] h-[304px] p-2 rounded-full bg-surface-container-high shadow-xl flex items-center justify-center">
            <div className="absolute inset-1.5 rounded-full border border-dashed border-outline-variant/40 pointer-events-none" />

            {/* Rotating Wheel Disc */}
            <div
              className="relative w-full h-full rounded-full overflow-hidden shadow-inner will-change-transform"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: 'transform 4500ms cubic-bezier(0.15, 0.9, 0.25, 1)',
              }}
            >
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <path d="M 50 50 L 100 50 A 50 50 0 0 1 75 93.30 Z" fill="#eba239" />
                <path d="M 50 50 L 75 93.30 A 50 50 0 0 1 25 93.30 Z" fill="#a33c35" />
                <path d="M 50 50 L 25 93.30 A 50 50 0 0 1 0 50 Z" fill="#ffddb6" />
                <path d="M 50 50 L 0 50 A 50 50 0 0 1 25 6.70 Z" fill="#586400" />
                <path d="M 50 50 L 25 6.70 A 50 50 0 0 1 75 6.70 Z" fill="#fe8075" />
                <path d="M 50 50 L 75 6.70 A 50 50 0 0 1 100 50 Z" fill="#daec6b" />
              </svg>

              {ROULETTE_MENU_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ transform: `rotate(${item.centerAngle}deg)` }}
                >
                  <div className={`flex flex-col items-center pb-32 ${item.textColorClass}`}>
                    <span className="text-[18px] drop-shadow-sm">{item.emoji}</span>
                    <span className="text-[12px] font-bold tracking-tight">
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
              className="absolute z-30 w-20 h-20 rounded-full bg-primary text-on-primary flex flex-col items-center justify-center shadow-lg active:scale-95 transition-all select-none group disabled:opacity-90"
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
        </section>

        {/* Right: Status / Winner Card + Action Dock */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low rounded-full px-4 py-2.5 shadow-sm">
            <span
              className={`material-symbols-outlined text-[16px] text-primary ${
                isSpinning ? 'animate-spin' : ''
              }`}
            >
              {isSpinning ? 'progress_activity' : winner ? 'celebration' : 'touch_app'}
            </span>
            <span>
              {isSpinning
                ? '행운의 룰렛이 신나게 회전하고 있어요...'
                : winner
                ? `'${winner.name}' 당첨! 오늘의 추천 메뉴예요.`
                : '가운데 돌리기 버튼을 눌러 오늘의 메뉴를 정해보세요!'}
            </span>
          </div>

          {winner && (
            <div className="bg-surface-container-lowest rounded-[2rem] p-5 shadow-md flex flex-col gap-3 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-surface-container shadow-inner">
                  <SafeImage
                    src={winner.imageUrl}
                    alt={winner.name}
                    className="w-full h-full object-cover"
                    fallbackIcon={winner.icon}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-1">
                    <span className="font-bold text-primary">{winner.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{winner.calories}</span>
                  </div>
                  <h3 className="text-[20px] font-bold text-on-surface truncate">
                    {winner.emoji} {winner.name}
                  </h3>
                  <p className="text-xs font-semibold text-tertiary mt-0.5">
                    {winner.mood}
                  </p>
                </div>
              </div>
              <p className="text-[13px] text-on-surface-variant leading-relaxed bg-surface-container-low rounded-xl p-3">
                {winner.desc}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-12 gap-2.5 pt-1">
            <button
              type="button"
              disabled={isSpinning}
              onClick={resetRoulette}
              className="col-span-4 min-h-[52px] py-3 px-3 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high active:translate-y-[1px] flex items-center justify-center gap-1 text-[14px] font-bold shadow-sm transition-all whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[20px] text-secondary">
                replay
              </span>
              <span>다시 하기</span>
            </button>
            <button
              type="button"
              disabled={isSpinning}
              onClick={handleConfirm}
              className={`col-span-8 min-h-[52px] py-3 px-4 rounded-full active:translate-y-[1px] flex items-center justify-center gap-2 text-[14px] font-bold shadow-md transition-all whitespace-nowrap ${
                isSaved
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-primary text-on-primary hover:bg-on-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isSaved ? 'check' : 'bookmark_add'}
              </span>
              <span>{isSaved ? '도감에 등록 완료!' : '이 메뉴로 결정하기'}</span>
            </button>
          </div>

          {isSaved && winner && (
            <div className="flex items-center justify-between gap-3 py-2.5 px-4 rounded-2xl bg-tertiary-container/40 text-on-tertiary-container text-xs font-semibold">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined icon-filled text-[16px]">
                  check_circle
                </span>
                <span>내 맛도감에 오늘의 메뉴 도장이 찍혔어요!</span>
              </div>
              <button
                type="button"
                onClick={() => onViewMap(winner.name)}
                className="font-bold text-primary hover:underline whitespace-nowrap shrink-0 min-h-[36px] px-1"
              >
                맛집 보기 →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
