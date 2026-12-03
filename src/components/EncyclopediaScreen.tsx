import { LOCKED_STAMP_HINTS } from '../data/foodCatalog';
import { StampItem } from '../types/food';

interface EncyclopediaScreenProps {
  stamps: StampItem[];
  onViewMap: (dishName?: string) => void;
  onShowToast: (msg: string) => void;
}

export function EncyclopediaScreen({
  stamps,
  onViewMap,
  onShowToast,
}: EncyclopediaScreenProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-5 pt-4 pb-12 flex flex-col gap-6">
      {/* 1. Top Summary Banner Card */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary-fixed/70 via-surface-container-low to-primary-container/25 p-6 shadow-sm flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1 min-w-0">
          <h2 className="text-[24px] font-bold text-on-surface truncate">
            나의 맛도감
          </h2>
          <p className="text-[12px] text-on-surface-variant">
            오늘도 맛있는 한 끼를 기록해보세요!
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[22px] font-extrabold text-primary tabular-nums">
            {stamps.length}
          </span>
          <span className="text-[12px] font-semibold text-on-surface-variant ml-1">
            / {stamps.length + LOCKED_STAMP_HINTS.length} 스탬프
          </span>
        </div>
      </section>

      {/* 2. Stamp Collection Grid */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[18px] font-semibold text-on-surface">
            나의 스탬프 컬렉션
          </h3>
          <span className="text-xs font-semibold text-on-surface-variant">
            터치하여 획득 기록 확인
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          {stamps.map((stamp) => (
            <button
              key={stamp.id}
              type="button"
              onClick={() => onShowToast(`${stamp.name} · ${stamp.date} 획득 완료!`)}
              className="relative flex flex-col items-center rounded-2xl bg-surface-container-lowest p-3 shadow-sm hover:shadow-md active:translate-y-[1px] transition-all text-center"
            >
              {stamp.isNew ? (
                <span className="absolute -top-1.5 right-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-on-secondary shadow-sm">
                  NEW
                </span>
              ) : (
                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                  <span className="material-symbols-outlined icon-filled text-[12px]">
                    check
                  </span>
                </span>
              )}

              <div
                className={`relative flex h-14 w-14 items-center justify-center rounded-full ${stamp.bgClass} ${stamp.textClass} mb-2`}
              >
                <span className="material-symbols-outlined icon-filled text-[28px]">
                  {stamp.icon}
                </span>
              </div>

              <span className="text-[12px] font-semibold text-on-surface line-clamp-1 w-full">
                {stamp.name}
              </span>
              <span className="text-[11px] text-on-surface-variant mt-0.5 tabular-nums">
                {stamp.date}
              </span>
            </button>
          ))}

          {LOCKED_STAMP_HINTS.map((locked) => (
            <button
              key={locked.id}
              type="button"
              onClick={() =>
                onShowToast(`힌트: '${locked.hint}' 메뉴를 찾아 스탬프를 모아보세요!`)
              }
              className="relative flex flex-col items-center rounded-2xl bg-surface-container-low p-3 active:translate-y-[1px] transition-all text-center hover:bg-surface-container"
            >
              <div className="relative flex h-14 w-14 items-center justify-center mb-2">
                <svg
                  className="absolute inset-0 w-full h-full text-outline-variant"
                  fill="none"
                  viewBox="0 0 56 56"
                >
                  <circle
                    cx="28"
                    cy="28"
                    r="25"
                    stroke="currentColor"
                    strokeDasharray="5 4"
                    strokeWidth="2"
                  />
                </svg>
                <span className="material-symbols-outlined text-[24px] text-outline">
                  {locked.icon}
                </span>
              </div>
              <span className="text-[12px] font-semibold text-outline line-clamp-1 w-full">
                ???
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Bottom Action Bar */}
      <section className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onViewMap(stamps[0]?.name)}
          className="flex-1 flex items-center justify-center gap-2 rounded-full bg-primary-container py-3.5 px-4 text-[14px] font-bold text-on-primary-container shadow-sm hover:brightness-105 active:translate-y-[1px] transition-all"
        >
          <span className="material-symbols-outlined icon-filled text-[20px]">
            map
          </span>
          <span>맛집 지도 보기</span>
        </button>
      </section>
    </div>
  );
}
