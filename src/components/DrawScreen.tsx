import { useMemo, useState } from 'react';
import origamiPaperLotImg from '../assets/images/origami_paper_lot.png';
import { buildDrawItems, getGoogleMapsSearchUrl } from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface DrawScreenProps {
  preferences: UserPreferences;
  onConfirmDish: (dishName: string, icon: string) => void;
}

interface PaperPlacement {
  leftPercent: number;
  topPercent: number;
  rotateDeg: number;
  zIndex: number;
}

const BASE_SLOTS = [
  { left: 26, top: 21, angle: -20 },
  { left: 73, top: 23, angle: 17 },
  { left: 49, top: 49, angle: -7 },
  { left: 25, top: 76, angle: 15 },
  { left: 74, top: 75, angle: -24 },
];

function computeScatterPlacements(seed: number): PaperPlacement[] {
  const order = [0, 1, 2, 3, 4];
  let s = Math.floor(seed * 2147483647) || 1;
  const nextRand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };

  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  return order.map((slotIdx, idx) => {
    const slot = BASE_SLOTS[slotIdx];
    const leftJitter = (nextRand() - 0.5) * 10;
    const topJitter = (nextRand() - 0.5) * 8;
    const angleJitter = (nextRand() - 0.5) * 26;
    return {
      leftPercent: Math.min(78, Math.max(22, slot.left + leftJitter)),
      topPercent: Math.min(82, Math.max(18, slot.top + topJitter)),
      rotateDeg: Math.round(slot.angle + angleJitter),
      zIndex: 10 + idx,
    };
  });
}

export function DrawScreen({
  preferences,
  onConfirmDish,
}: DrawScreenProps) {
  const [mixSeed, setMixSeed] = useState(() => Math.random());
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [showUnfoldModal, setShowUnfoldModal] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);

  const drawItems = useMemo(
    () => buildDrawItems(preferences.categories, mixSeed),
    [preferences.categories, mixSeed]
  );

  const placements = useMemo(
    () => computeScatterPlacements(mixSeed),
    [mixSeed]
  );

  const pickedFood =
    pickedIdx !== null && drawItems[pickedIdx] ? drawItems[pickedIdx] : null;

  const handlePickPaper = (idx: number) => {
    if (isShuffling) return;
    setPickedIdx(idx);
    setShowUnfoldModal(true);
  };

  const handleRetryShuffle = () => {
    setShowUnfoldModal(false);
    setPickedIdx(null);
    setIsShuffling(true);
    setMixSeed(Math.random());
    setTimeout(() => {
      setIsShuffling(false);
    }, 320);
  };

  const handleCloseModal = () => {
    setShowUnfoldModal(false);
    setPickedIdx(null);
  };

  const handleConfirmToMap = () => {
    if (!pickedFood) return;
    onConfirmDish(pickedFood.name, pickedFood.icon);
    setShowUnfoldModal(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto h-full px-5 py-3 pb-6 flex flex-col items-center justify-center gap-4 overflow-hidden">
      {/* Status Prompt */}
      <div className="flex items-center justify-center text-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface-variant text-[12px] font-semibold shadow-sm shrink-0">
        <span className="material-symbols-outlined text-primary text-[18px] animate-bounce">
          touch_app
        </span>
        <span className="text-center">
          흩어져 있는 종이 제비 중 하나를 눌러 펼쳐보세요!
        </span>
      </div>

      {/* Scattered Folded Paper Lots Tray */}
      <div className="relative w-full flex-1 min-h-[260px] max-h-[380px] rounded-[2.25rem] bg-surface-container-low border border-outline-variant/70 shadow-inner overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-45 bg-[radial-gradient(circle_at_center,rgba(250,162,100,0.22)_0%,transparent_70%)]" />

        {drawItems.map((food, idx) => {
          const pos = placements[idx];
          const isPicked = pickedIdx === idx;
          return (
            <button
              key={`${mixSeed}-${food.name}-${idx}`}
              type="button"
              aria-label={`종이 제비 ${idx + 1}`}
              onClick={() => handlePickPaper(idx)}
              style={{
                left: `${pos.leftPercent}%`,
                top: `${pos.topPercent}%`,
                transform: `translate(-50%, -50%) rotate(${pos.rotateDeg}deg)`,
                zIndex: isPicked ? 30 : pos.zIndex,
              }}
              className={`absolute group transition-all duration-300 focus:outline-none ${
                isShuffling ? 'animate-paper-shuffle' : ''
              }`}
            >
              <img
                src={origamiPaperLotImg}
                alt={`종이 제비 ${idx + 1}`}
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain mix-blend-multiply drop-shadow-[0_6px_12px_rgba(96,60,0,0.16)] group-hover:scale-110 group-hover:-translate-y-2 group-active:scale-90 transition-transform duration-150 select-none"
                draggable={false}
              />
            </button>
          );
        })}
      </div>

      {/* Unfolded Paper Large Modal */}
      {showUnfoldModal && pickedFood && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="draw-winner-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-sm bg-surface border-2 border-outline-variant rounded-[1.75rem] p-7 shadow-2xl flex flex-col items-center text-center gap-7 relative animate-modal-pop overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="창 닫기"
              onClick={(e) => {
                e.stopPropagation();
                handleCloseModal();
              }}
              className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center transition-colors z-30"
            >
              <span className="material-symbols-outlined text-[20px] pointer-events-none">
                close
              </span>
            </button>

            <div className="w-full pt-3 px-10 flex flex-col items-center text-center relative z-10">
              <h2
                id="draw-winner-title"
                className="text-[28px] font-extrabold text-on-surface tracking-tight leading-tight text-center"
              >
                {pickedFood.name}
              </h2>
            </div>

            <div className="w-40 h-40 rounded-none overflow-hidden bg-surface-container shadow-md shrink-0 relative z-10">
              <SafeImage
                src={pickedFood.imageUrl}
                alt={pickedFood.name}
                className="w-full h-full object-cover"
                fallbackIcon={pickedFood.icon}
              />
            </div>

            <div className="w-full grid grid-cols-2 gap-3 pt-2 relative z-10">
              <button
                type="button"
                onClick={handleRetryShuffle}
                className="min-h-[52px] py-3 px-4 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0.5 active:scale-95 transition-all whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  replay
                </span>
                <span>다시</span>
              </button>

              <a
                href={getGoogleMapsSearchUrl(pickedFood.name)}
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
