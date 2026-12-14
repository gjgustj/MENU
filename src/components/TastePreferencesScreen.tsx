import { CATEGORY_OPTIONS, PRIORITY_OPTIONS } from '../data/foodCatalog';
import { UserPreferences } from '../types/food';

interface TastePreferencesScreenProps {
  preferences: UserPreferences;
  onReset: () => void;
  onEditPreferences: () => void;
}

export function TastePreferencesScreen({
  preferences,
  onReset,
  onEditPreferences,
}: TastePreferencesScreenProps) {
  const selectedCategoryNames = CATEGORY_OPTIONS.filter((c) =>
    preferences.categories.includes(c.id)
  ).map((c) => c.name);

  const selectedPriorityTitles = PRIORITY_OPTIONS.filter((p) =>
    preferences.priorities.includes(p.id)
  ).map((p) => p.title);

  const allDislikes = [
    ...preferences.dislikes,
    ...(preferences.customDislikes ?? []),
  ];

  const allAllergies = [
    ...preferences.allergies,
    ...(preferences.customAllergies ?? []),
  ];

  const dislikeDisplayItems = preferences.dislikeNone
    ? ['없어요, 다 잘 먹어요']
    : allDislikes;

  const allergyDisplayItems = preferences.allergyNone
    ? ['알레르기 없음']
    : allAllergies;

  const renderVerticalItems = (items: string[]) => {
    if (items.length === 0) {
      return (
        <span className="text-[12px] text-on-surface-variant/70 font-medium">
          선택 없음
        </span>
      );
    }
    return (
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="text-[13px] text-on-surface-variant font-medium leading-snug flex items-start gap-1.5 break-keep"
          >
            <span className="w-1 h-1 rounded-full bg-primary/70 mt-2 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="w-full max-w-md mx-auto h-full px-5 pt-3 pb-7 sm:pb-9 flex flex-col justify-between gap-4 overflow-hidden">
      {/* Saved Summary Card */}
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFE4CE]/65 via-surface-container-lowest to-[#FAA264]/20 border border-outline-variant/80 p-4 sm:p-5 shadow-sm flex-1 min-h-0 flex flex-col gap-3">
        <h2 className="text-[20px] sm:text-[22px] font-extrabold text-on-surface tracking-tight px-1 shrink-0">
          나의 저장된 입맛
        </h2>

        {/* 2x2 Summary Grid matching wireframe */}
        <div className="grid grid-cols-2 grid-rows-2 flex-1 min-h-0 rounded-[1.25rem] border border-outline-variant bg-surface-container-lowest/90 overflow-hidden">
          {/* Top-Left: 기피 음식 */}
          <div className="p-3 sm:p-3.5 min-h-[120px] border-r border-b border-outline-variant flex flex-col gap-2 overflow-y-auto no-scrollbar">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined icon-filled text-[13px]">
                  thumb_down
                </span>
              </span>
              <span className="text-[12px] font-bold text-on-surface whitespace-nowrap">
                기피 음식
              </span>
            </div>
            {renderVerticalItems(dislikeDisplayItems)}
          </div>

          {/* Top-Right: 알레르기 */}
          <div className="p-3 sm:p-3.5 min-h-[120px] border-b border-outline-variant flex flex-col gap-2 overflow-y-auto no-scrollbar">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-6 h-6 rounded-full bg-[#FAA264]/35 text-on-primary-fixed-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined icon-filled text-[13px]">
                  warning
                </span>
              </span>
              <span className="text-[12px] font-bold text-on-surface whitespace-nowrap">
                알레르기
              </span>
            </div>
            {renderVerticalItems(allergyDisplayItems)}
          </div>

          {/* Bottom-Left: 선호 카테고리 */}
          <div className="p-3 sm:p-3.5 min-h-[120px] border-r border-outline-variant flex flex-col gap-2 overflow-y-auto no-scrollbar">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-6 h-6 rounded-full bg-[#FAA264]/35 text-on-primary-fixed-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined icon-filled text-[13px]">
                  ramen_dining
                </span>
              </span>
              <span className="text-[12px] font-bold text-on-surface whitespace-nowrap">
                선호 카테고리
              </span>
            </div>
            {renderVerticalItems(selectedCategoryNames)}
          </div>

          {/* Bottom-Right: 중요 기준 */}
          <div className="p-3 sm:p-3.5 min-h-[120px] flex flex-col gap-2 overflow-y-auto no-scrollbar">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-6 h-6 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined icon-filled text-[13px]">
                  auto_awesome
                </span>
              </span>
              <span className="text-[12px] font-bold text-on-surface whitespace-nowrap">
                중요 기준
              </span>
            </div>
            {renderVerticalItems(selectedPriorityTitles)}
          </div>
        </div>
      </section>

      {/* Bottom Side-by-Side Buttons */}
      <div className="w-full grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onReset}
          className="h-14 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-[15px] font-bold shadow-sm hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md active:translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[20px] text-secondary">
            refresh
          </span>
          <span>초기화</span>
        </button>

        <button
          type="button"
          onClick={onEditPreferences}
          className="h-14 rounded-full bg-primary-container text-on-primary text-[15px] font-bold shadow-[0_8px_22px_-6px_rgba(236,104,9,0.45)] hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg active:translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[20px]">edit</span>
          <span>수정하기</span>
        </button>
      </div>
    </div>
  );
}
