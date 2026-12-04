import { useState } from 'react';
import {
  ALLERGY_OPTIONS,
  CATEGORY_OPTIONS,
  DISLIKE_OPTIONS,
  PRIORITY_OPTIONS,
} from '../data/foodCatalog';
import { UserPreferences } from '../types/food';

interface TastePreferencesScreenProps {
  preferences: UserPreferences;
  onUpdate: (patch: Partial<UserPreferences>) => void;
  onReset: () => void;
  onGoRecommend: () => void;
  onShowToast: (msg: string) => void;
}

export function TastePreferencesScreen({
  preferences,
  onUpdate,
  onReset,
  onGoRecommend,
  onShowToast,
}: TastePreferencesScreenProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customText, setCustomText] = useState('');
  const [shakingPriorityId, setShakingPriorityId] = useState<string | null>(null);

  const toggleDislike = (id: string) => {
    const exists = preferences.dislikes.includes(id);
    const next = exists
      ? preferences.dislikes.filter((x) => x !== id)
      : [...preferences.dislikes, id];
    onUpdate({ dislikes: next, dislikeNone: false, hasCompletedOnboarding: true });
  };

  const toggleDislikeNone = () => {
    const nextNone = !preferences.dislikeNone;
    onUpdate({
      dislikeNone: nextNone,
      dislikes: nextNone ? [] : preferences.dislikes,
      hasCompletedOnboarding: true,
    });
  };

  const toggleAllergy = (id: string) => {
    const exists = preferences.allergies.includes(id);
    const next = exists
      ? preferences.allergies.filter((x) => x !== id)
      : [...preferences.allergies, id];
    onUpdate({ allergies: next, allergyNone: false, hasCompletedOnboarding: true });
  };

  const toggleAllergyNone = () => {
    const nextNone = !preferences.allergyNone;
    onUpdate({
      allergyNone: nextNone,
      allergies: nextNone ? [] : preferences.allergies,
      customAllergies: nextNone ? [] : preferences.customAllergies,
      hasCompletedOnboarding: true,
    });
  };

  const addCustomAllergy = () => {
    const trimmed = customText.trim();
    if (!trimmed) return;
    if (!preferences.customAllergies.includes(trimmed)) {
      onUpdate({
        customAllergies: [...preferences.customAllergies, trimmed],
        allergyNone: false,
        hasCompletedOnboarding: true,
      });
    }
    setCustomText('');
    setShowCustomInput(false);
  };

  const removeCustomAllergy = (item: string) => {
    onUpdate({
      customAllergies: preferences.customAllergies.filter((x) => x !== item),
    });
  };

  const toggleCategory = (id: string) => {
    const exists = preferences.categories.includes(id);
    const next = exists
      ? preferences.categories.filter((c) => c !== id)
      : [...preferences.categories, id];
    onUpdate({ categories: next, hasCompletedOnboarding: true });
  };

  const togglePriority = (id: string) => {
    const exists = preferences.priorities.includes(id);
    if (exists) {
      onUpdate({
        priorities: preferences.priorities.filter((p) => p !== id),
        hasCompletedOnboarding: true,
      });
    } else {
      if (preferences.priorities.length >= 3) {
        setShakingPriorityId(id);
        setTimeout(() => setShakingPriorityId(null), 350);
        onShowToast('중요 기준은 최대 3개까지 선택할 수 있어요.');
        return;
      }
      onUpdate({
        priorities: [...preferences.priorities, id],
        hasCompletedOnboarding: true,
      });
    }
  };

  const handleSave = () => {
    onUpdate({ hasCompletedOnboarding: true });
    onShowToast('내 입맛 취향이 저장되었습니다!');
  };

  const selectedCategoryNames = CATEGORY_OPTIONS.filter((c) =>
    preferences.categories.includes(c.id)
  ).map((c) => c.name);

  const selectedPriorityTitles = PRIORITY_OPTIONS.filter((p) =>
    preferences.priorities.includes(p.id)
  ).map((p) => p.title);

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-4 pb-28 flex flex-col gap-5">
      {/* Saved Summary Card */}
      <section className="rounded-[2rem] bg-gradient-to-br from-[#FFE4CE] via-surface-container-lowest to-[#FAA264]/25 border border-outline-variant/60 p-5 shadow-sm flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] font-extrabold text-on-surface tracking-tight">
              나의 저장된 입맛
            </h2>
            <p className="text-[12px] text-on-surface-variant mt-0.5">
              변경한 내용은 즉시 브라우저에 저장되어 맞춤 추천에 반영됩니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowCustomInput(false);
              setCustomText('');
              onReset();
            }}
            className="min-h-[40px] px-3.5 py-1.5 rounded-full bg-surface-container-lowest/90 hover:bg-surface-container text-[12px] font-bold text-secondary shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            초기화
          </button>
        </div>

        {/* Summary Lines */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] bg-surface-container-lowest/80 rounded-2xl p-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-primary">기피 음식</span>
            <span className="text-on-surface-variant truncate">
              {preferences.dislikeNone
                ? '없어요, 다 잘 먹어요'
                : preferences.dislikes.length > 0
                ? preferences.dislikes.join(', ')
                : '선택 없음'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-secondary">알레르기</span>
            <span className="text-on-surface-variant truncate">
              {preferences.allergyNone
                ? '알레르기 없음'
                : preferences.allergies.length + preferences.customAllergies.length > 0
                ? [...preferences.allergies, ...preferences.customAllergies].join(', ')
                : '선택 없음'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-primary">선호 카테고리</span>
            <span className="text-on-surface-variant truncate">
              {selectedCategoryNames.length > 0
                ? selectedCategoryNames.join(', ')
                : '선택 없음'}
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-bold text-tertiary">중요 기준</span>
            <span className="text-on-surface-variant truncate">
              {selectedPriorityTitles.length > 0
                ? selectedPriorityTitles.join(', ')
                : '선택 없음'}
            </span>
          </div>
        </div>
      </section>

      {/* 1. Dislikes Edit Section */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-primary text-[20px]">
              thumb_down
            </span>
            <h3 className="text-[17px] font-bold text-on-surface">
              기피하는 음식 종류
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-on-surface-variant">
            중복 선택 가능
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {DISLIKE_OPTIONS.map((item) => {
            const active = preferences.dislikes.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleDislike(item.id)}
                className={`min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] transition-all active:scale-95 shadow-sm ${
                  active
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleDislikeNone}
          className={`w-full min-h-[46px] flex items-center gap-2.5 p-3.5 rounded-[1rem] text-[13px] transition-all ${
            preferences.dislikeNone
              ? 'bg-tertiary-container text-on-tertiary-container font-bold'
              : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center ${
              preferences.dislikeNone
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-highest text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">check</span>
          </span>
          <span>없어요, 다 잘 먹어요!</span>
        </button>
      </section>

      {/* 2. Allergies Edit Section */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-secondary text-[20px]">
              warning
            </span>
            <h3 className="text-[17px] font-bold text-on-surface">
              알레르기 설정
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-on-surface-variant">
            추천에서 자동 제외
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {ALLERGY_OPTIONS.map((item) => {
            const active = preferences.allergies.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleAllergy(item.id)}
                className={`min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] transition-all active:scale-95 shadow-sm ${
                  active
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </button>
            );
          })}

          {preferences.customAllergies.map((custom) => (
            <button
              key={custom}
              type="button"
              onClick={() => removeCustomAllergy(custom)}
              className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-container text-on-primary-container text-[13px] font-bold shadow-sm"
            >
              <span>🍽️</span>
              <span>{custom}</span>
              <span className="material-symbols-outlined text-[15px]">close</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowCustomInput((v) => !v)}
            className="min-h-[44px] flex items-center gap-1 px-3.5 py-2 rounded-full bg-surface-container-high text-primary text-[13px] font-bold"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>직접 입력</span>
          </button>
        </div>

        {showCustomInput && (
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomAllergy();
                }
              }}
              placeholder="예: 키위, 토마토, 복숭아"
              className="flex-1 min-h-[44px] bg-surface-container px-4 py-2 rounded-full text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-highest"
            />
            <button
              type="button"
              onClick={addCustomAllergy}
              className="min-h-[44px] px-4 py-2 rounded-full bg-primary-container text-on-primary-container text-[12px] font-bold"
            >
              추가
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={toggleAllergyNone}
          className={`w-full min-h-[46px] flex items-center gap-2.5 p-3.5 rounded-[1rem] text-[13px] transition-all ${
            preferences.allergyNone
              ? 'bg-tertiary-container text-on-tertiary-container font-bold'
              : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full flex items-center justify-center ${
              preferences.allergyNone
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-highest text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">check</span>
          </span>
          <span>알레르기가 전혀 없어요</span>
        </button>
      </section>

      {/* 3. Preferred Categories Edit Section */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-primary text-[20px]">
              ramen_dining
            </span>
            <h3 className="text-[17px] font-bold text-on-surface">
              선호 음식 카테고리
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-primary tabular-nums">
            {preferences.categories.length}개 선택됨
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {CATEGORY_OPTIONS.map((cat) => {
            const selected = preferences.categories.includes(cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className={`min-h-[52px] p-3 rounded-2xl flex items-center justify-between gap-2 text-left transition-all border-2 ${
                  selected
                    ? 'bg-surface-container-lowest border-primary-container shadow-sm'
                    : 'bg-surface-container border-transparent hover:bg-surface-container-high'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`material-symbols-outlined icon-filled text-[20px] ${cat.iconColorClass}`}
                  >
                    {cat.icon}
                  </span>
                  <span className="text-[13px] font-bold text-on-surface truncate">
                    {cat.name}
                  </span>
                </div>
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-highest text-transparent'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px] font-bold">
                    check
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Meal Priorities Edit Section */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-tertiary text-[20px]">
              auto_awesome
            </span>
            <h3 className="text-[17px] font-bold text-on-surface">
              식사 중요 기준
            </h3>
          </div>
          <span className="text-[12px] font-bold text-secondary tabular-nums">
            {preferences.priorities.length} / 3 선택됨
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {PRIORITY_OPTIONS.map((item) => {
            const selected = preferences.priorities.includes(item.id);
            const isShaking = shakingPriorityId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePriority(item.id)}
                className={`w-full text-left p-3 rounded-2xl flex items-center justify-between gap-2 transition-all border-2 ${
                  selected
                    ? 'bg-surface-container-lowest border-primary-container shadow-sm'
                    : 'bg-surface-container border-transparent hover:bg-surface-container-high'
                } ${isShaking ? 'animate-shake-gentle' : ''}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[18px] shrink-0">{item.emoji}</span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-on-surface truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-on-surface-variant truncate">
                      {item.desc}
                    </div>
                  </div>
                </div>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-surface-container-highest text-outline'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {selected ? 'check' : 'add'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Fixed Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 p-4 bg-gradient-to-t from-surface via-surface/95 to-transparent pb-safe z-40">
        <div className="max-w-lg mx-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={onGoRecommend}
            className="flex-1 h-13 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[13px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            <span className="material-symbols-outlined text-[18px] text-primary">
              casino
            </span>
            <span>메뉴 추천받기</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex-[1.3] h-13 rounded-full bg-primary-container text-on-primary-container hover:brightness-105 text-[14px] font-extrabold flex items-center justify-center gap-1.5 shadow-md active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined icon-filled text-[20px]">
              check_circle
            </span>
            <span>수정 완료</span>
          </button>
        </div>
      </div>
    </div>
  );
}
