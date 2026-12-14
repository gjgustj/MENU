import { LOCKED_STAMP_HINTS } from '../data/foodCatalog';
import { StampItem } from '../types/food';

interface EncyclopediaScreenProps {
  stamps: StampItem[];
  onShowToast: (msg: string) => void;
}

export function EncyclopediaScreen({
  stamps,
  onShowToast,
}: EncyclopediaScreenProps) {
  return (
    <div className="w-full max-w-4xl mx-auto h-full px-5 pt-3 pb-6 flex flex-col gap-3.5 overflow-hidden">
      {/* 1. Top Summary Banner Card */}
      <section className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-[#FFE4CE] via-surface-container-lowest to-[#FAA264]/30 border border-outline-variant/60 p-4 sm:p-5 shadow-sm flex items-center justify-between gap-4 shrink-0">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 className="text-[20px] sm:text-[24px] font-bold text-on-surface truncate">
            나의 맛도감
          </h2>
          <p className="text-[12px] text-on-surface-variant">
            오늘도 맛있는 한 끼를 기록해보세요!
          </p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[20px] sm:text-[22px] font-extrabold text-primary tabular-nums">
            {stamps.length}
          </span>
          <span className="text-[12px] font-semibold text-on-surface-variant ml-1">
            / {stamps.length + LOCKED_STAMP_HINTS.length} 스탬프
          </span>
        </div>
      </section>

      {/* 2. Stamp Collection Grid */}
      <section className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
        <div className="flex items-center justify-between shrink-0">
          <h3 className="text-[16px] sm:text-[18px] font-semibold text-on-surface">
            나의 스탬프 컬렉션
          </h3>
          <span className="text-xs font-semibold text-on-surface-variant">
            터치하여 획득 기록 확인
          </span>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-1">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-2.5 pt-1.5">
            {stamps.map((stamp) => (
              <button
                key={stamp.id}
                type="button"
                onClick={() => onShowToast(`${stamp.name} · ${stamp.date} 획득 완료!`)}
                className="relative flex flex-col items-center rounded-2xl bg-surface-container-lowest border border-outline-variant/50 p-2 sm:p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.04] active:translate-y-0.5 active:scale-95 transition-all text-center"
              >
                {stamp.isNew ? (
                  <span className="absolute -top-1.5 right-2 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-on-secondary shadow-sm">
                    NEW
                  </span>
                ) : (
                  <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-tertiary-container text-on-tertiary-container">
                    <span className="material-symbols-outlined icon-filled text-[12px]">
                      check
                    </span>
                  </span>
                )}

                <div
                  className={`relative flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full ${stamp.bgClass} ${stamp.textClass} mb-1.5`}
                >
                  <span className="material-symbols-outlined icon-filled text-[24px] sm:text-[28px]">
                    {stamp.icon}
                  </span>
                </div>

                <span className="text-[12px] font-semibold text-on-surface line-clamp-1 w-full">
                  {stamp.name}
                </span>
                <span className="text-[10px] sm:text-[11px] text-on-surface-variant mt-0.5 tabular-nums">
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
                className="relative flex flex-col items-center rounded-2xl bg-surface-container-low p-2 sm:p-3 hover:-translate-y-0.5 hover:scale-[1.04] hover:shadow-sm active:translate-y-0.5 active:scale-95 transition-all text-center hover:bg-surface-container"
              >
                <div className="relative flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center mb-1.5">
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
                  <span className="material-symbols-outlined text-[22px] sm:text-[24px] text-outline">
                    {locked.icon}
                  </span>
                </div>
                <span className="text-[12px] font-semibold text-outline line-clamp-1 w-full">
                  ???
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
