import { useState } from 'react';
import { DRAW_FOOD_SETS } from '../data/foodCatalog';
import { SafeImage } from './SafeImage';

interface DrawScreenProps {
  onConfirmDish: (dishName: string, icon: string) => void;
  onViewMap: (dishName: string) => void;
}

export function DrawScreen({ onConfirmDish, onViewMap }: DrawScreenProps) {
  const [setIndex, setSetIndex] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const currentFoods = DRAW_FOOD_SETS[setIndex];
  const pickedFood = pickedIdx !== null ? currentFoods[pickedIdx] : null;

  const handleFlip = (idx: number) => {
    if (pickedIdx !== null) return;
    setPickedIdx(idx);
    setIsSaved(false);
  };

  const resetDraw = (switchSet: boolean) => {
    if (switchSet) {
      setSetIndex((prev) => (prev + 1) % DRAW_FOOD_SETS.length);
    }
    setPickedIdx(null);
    setIsSaved(false);
  };

  const handleShakeJar = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      resetDraw(true);
    }, 280);
  };

  const handleConfirm = () => {
    if (pickedIdx === null) {
      handleFlip(0);
      return;
    }
    const food = currentFoods[pickedIdx];
    setIsSaved(true);
    onConfirmDish(food.name, food.icon);
  };

  const frontIconStyles = [
    { bg: 'bg-primary-fixed', text: 'text-primary', icon: 'stars' },
    { bg: 'bg-tertiary-fixed', text: 'text-tertiary', icon: 'eco' },
    { bg: 'bg-secondary-fixed', text: 'text-secondary', icon: 'volunteer_activism' },
    { bg: 'bg-primary-fixed', text: 'text-primary', icon: 'lunch_dining' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto px-5 py-4 pb-12 flex flex-col">
      {/* Status Hint Banner */}
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-4 w-56 h-32 bg-primary-container/20 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-[12px] font-semibold mb-4 shadow-sm">
          <span className="material-symbols-outlined text-primary text-[18px] animate-bounce">
            touch_app
          </span>
          <span>
            {pickedFood
              ? `축하합니다! [제비 ${(pickedIdx ?? 0) + 1}]에서 '${pickedFood.name}'이(가) 나왔어요!`
              : '카드를 터치하면 즉시 오늘의 메뉴가 공개됩니다!'}
          </span>
        </div>

        {/* 4 Mystery Cards Grid */}
        <div
          className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3"
          style={{ perspective: '1000px' }}
        >
          {currentFoods.map((food, idx) => {
            const isFlipped = pickedIdx === idx;
            const isDimmed = pickedIdx !== null && pickedIdx !== idx;
            const frontStyle = frontIconStyles[idx];

            return (
              <button
                key={`${setIndex}-${idx}`}
                type="button"
                onClick={() => handleFlip(idx)}
                className={`text-left select-none transition-opacity ${
                  isDimmed ? 'opacity-60' : 'opacity-100'
                } ${isShaking ? 'animate-pulse' : ''}`}
              >
                <div
                  className="relative w-full h-[184px] transition-transform duration-700"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isFlipped
                      ? 'rotateY(180deg) scale(1.02)'
                      : 'rotateY(0deg) scale(1)',
                  }}
                >
                  {/* Card Front */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-[#FFE9B8] via-primary-container to-[#D6831B] p-[3px] shadow-[0_8px_20px_-4px_rgba(151,51,45,0.14)] flex flex-col active:scale-[0.98] transition-transform"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div className="w-full h-full rounded-[13px] bg-surface-container-lowest/90 backdrop-blur-sm flex flex-col items-center justify-between p-3.5 relative overflow-hidden">
                      <div className="w-full flex items-center justify-between">
                        <span className="w-6 h-6 rounded-full bg-surface-container-high flex items-center justify-center text-[11px] text-on-surface-variant font-bold tabular-nums">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="flex flex-col items-center gap-1 my-auto">
                        <div
                          className={`w-12 h-12 rounded-full ${frontStyle.bg} flex items-center justify-center shadow-inner`}
                        >
                          <span
                            className={`material-symbols-outlined ${frontStyle.text} text-[28px]`}
                          >
                            {frontStyle.icon}
                          </span>
                        </div>
                        <span className="text-[17px] text-on-surface font-extrabold tracking-tight mt-1">
                          제비 {idx + 1}
                        </span>
                      </div>
                      <span className="text-[11px] text-primary font-semibold flex items-center gap-1">
                        터치해서 뒤집기
                        <span className="material-symbols-outlined text-[14px]">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Card Back */}
                  <div
                    className="absolute inset-0 w-full h-full rounded-2xl bg-surface-container-lowest p-3 shadow-md flex flex-col items-center justify-between overflow-hidden"
                    style={{
                      transform: 'rotateY(180deg)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <div className="w-full flex items-center justify-between">
                      <span className="text-[11px] font-bold text-secondary">
                        {food.luck}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] ${food.colorClass}`}
                      >
                        auto_awesome
                      </span>
                    </div>
                    <div className="flex flex-col items-center text-center my-auto px-1">
                      <div className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center mb-1.5 shadow-inner">
                        <span
                          className={`material-symbols-outlined text-[24px] ${food.colorClass}`}
                        >
                          {food.icon}
                        </span>
                      </div>
                      <span className="text-[11px] text-primary font-bold line-clamp-1">
                        {food.category}
                      </span>
                      <h4 className="text-[15px] text-on-surface font-extrabold line-clamp-2 mt-0.5 leading-snug">
                        {food.name}
                      </h4>
                    </div>
                    <div className="w-full py-1 text-center bg-surface-container-low rounded-lg text-[11px] text-tertiary font-bold">
                      {food.match}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ceramic Jar Shuffle Bar */}
      <div className="mt-4 flex items-center justify-between p-3.5 bg-surface-container-low rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-primary shadow-inner">
            <span className="material-symbols-outlined text-[24px]">casino</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-bold text-on-surface">
              도자기 제비 통 섞기
            </span>
            <span className="text-[12px] text-on-surface-variant">
              다른 맛 조합으로 제비 채우기
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleShakeJar}
          className="min-h-[40px] px-3.5 py-2 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest active:translate-y-[1px] transition-all flex items-center gap-1.5 shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px] text-primary">
            cyclone
          </span>
          <span className="text-[12px] font-semibold">통 흔들기</span>
        </button>
      </div>

      {/* Detailed Reveal Spotlight */}
      {pickedFood && (
        <div className="mt-4 rounded-2xl bg-surface-container-lowest p-4 shadow-[0_8px_24px_-4px_rgba(151,51,45,0.08)] flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-primary">{pickedFood.category}</span>
            <div className="flex items-center gap-1 text-tertiary">
              <span className="material-symbols-outlined text-[18px]">
                verified
              </span>
              <span>{pickedFood.match}</span>
            </div>
          </div>

          <div className="flex gap-3.5 items-center">
            <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-surface-container shadow-inner">
              <SafeImage
                src={pickedFood.imageUrl}
                alt={pickedFood.name}
                className="w-full h-full object-cover"
                fallbackIcon={pickedFood.icon}
              />
            </div>
            <div className="flex flex-col min-w-0 flex-1 gap-1">
              <h3 className="text-[20px] text-on-surface font-extrabold truncate">
                {pickedFood.name}
              </h3>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                {pickedFood.desc}
              </p>
              <div className="flex items-center gap-2 text-[11px] font-semibold text-on-surface-variant mt-0.5">
                <span className="tabular-nums">{pickedFood.calories}</span>
                {pickedFood.tags.map((t) => (
                  <span key={t}>
                    · {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Action Bar */}
      <section className="mt-5 flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5 w-full">
          <button
            type="button"
            onClick={() => resetDraw(true)}
            className="flex-1 min-h-[52px] py-3.5 px-4 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest active:translate-y-[1px] transition-all flex items-center justify-center gap-2 shadow-sm text-[14px] font-bold"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary">
              replay
            </span>
            <span>다시 뽑기</span>
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className={`flex-[1.4] min-h-[52px] py-3.5 px-4 rounded-full active:translate-y-[1px] transition-all flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(235,162,57,0.35)] text-[14px] font-bold ${
              isSaved
                ? 'bg-tertiary text-on-tertiary'
                : 'bg-primary-container text-on-primary-container hover:brightness-105'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isSaved ? 'check_circle' : 'bookmark_add'}
            </span>
            <span>
              {isSaved ? '도감 저장 완료!' : '이 메뉴 도감에 담기'}
            </span>
          </button>
        </div>

        {isSaved && pickedFood && (
          <button
            type="button"
            onClick={() => onViewMap(pickedFood.name)}
            className="w-full h-12 rounded-full bg-surface-container-low hover:bg-surface-container text-primary text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined icon-filled text-[18px]">
              map
            </span>
            <span>'{pickedFood.name}' 주변 맛집 보기</span>
          </button>
        )}
      </section>
    </div>
  );
}
