import { useState } from 'react';
import {
  ALLERGY_OPTIONS,
  CATEGORY_OPTIONS,
  DISLIKE_OPTIONS,
  PRIORITY_OPTIONS,
} from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface OnboardingIntroProps {
  onNext: () => void;
}

export function OnboardingIntroScreen({ onNext }: OnboardingIntroProps) {
  return (
    <div className="w-full max-w-2xl mx-auto px-5 py-6 flex flex-col gap-6 pb-10">
      <div
        className="flex flex-col gap-2 pt-2 text-center animate-cascade-reveal"
        style={{ animationDelay: '0ms' }}
      >
        <h2 className="text-[28px] font-extrabold text-on-surface tracking-tight leading-[36px] text-center">
          먼저 나의 음식 취향을
          <br />
          저장해 보세요!
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        <div
          className="flex items-center gap-4 p-4 rounded-[2rem] bg-surface-container-lowest border border-outline-variant/60 shadow-sm transition-transform duration-150 animate-cascade-reveal"
          style={{ animationDelay: '90ms' }}
        >
          <div className="w-12 h-12 shrink-0 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined icon-filled text-[24px]">
              no_meals
            </span>
          </div>
          <div className="flex flex-col min-w-0 gap-0.5">
            <h3 className="text-[17px] font-bold text-primary truncate">
              못 먹는 음식 & 알레르기
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              알레르기나 기피 음식을 미리 제외해요
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-4 p-4 rounded-[2rem] bg-surface-container-lowest border border-outline-variant/60 shadow-sm transition-transform duration-150 animate-cascade-reveal"
          style={{ animationDelay: '180ms' }}
        >
          <div className="w-12 h-12 shrink-0 rounded-full bg-[#FAA264]/35 text-on-primary-fixed-variant flex items-center justify-center">
            <span className="material-symbols-outlined icon-filled text-[24px]">
              ramen_dining
            </span>
          </div>
          <div className="flex flex-col min-w-0 gap-0.5">
            <h3 className="text-[17px] font-bold text-primary truncate">
              좋아하는 음식 스타일
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              한식, 일식, 양식 등 선호 카테고리를 골라요
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-4 p-4 rounded-[2rem] bg-surface-container-lowest border border-outline-variant/60 shadow-sm transition-transform duration-150 animate-cascade-reveal"
          style={{ animationDelay: '270ms' }}
        >
          <div className="w-12 h-12 shrink-0 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
            <span className="material-symbols-outlined icon-filled text-[24px]">
              auto_awesome
            </span>
          </div>
          <div className="flex flex-col min-w-0 gap-0.5">
            <h3 className="text-[17px] font-bold text-primary truncate">
              가장 중요한 순위
            </h3>
            <p className="text-[12px] text-on-surface-variant">
              한끼 식사에서 가장 중요한걸 골라요
            </p>
          </div>
        </div>
      </div>

      <div
        className="pt-2 animate-cascade-reveal"
        style={{ animationDelay: '360ms' }}
      >
        <button
          type="button"
          onClick={onNext}
          className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary text-[14px] font-bold shadow-[0_8px_22px_-6px_rgba(236,104,9,0.45)] flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-[0_14px_28px_-6px_rgba(236,104,9,0.55)] active:translate-y-0.5 active:scale-95"
        >
          <span>취향 저장하러가기</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}

interface OnboardingStep1Props {
  preferences: UserPreferences;
  onUpdate: (patch: Partial<UserPreferences>) => void;
  onNext: () => void;
}

export function OnboardingStep1Screen({
  preferences,
  onUpdate,
  onNext,
}: OnboardingStep1Props) {
  const [showCustomDislikeInput, setShowCustomDislikeInput] = useState(false);
  const [customDislikeText, setCustomDislikeText] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customText, setCustomText] = useState('');

  const toggleDislike = (id: string) => {
    const exists = preferences.dislikes.includes(id);
    const next = exists
      ? preferences.dislikes.filter((x) => x !== id)
      : [...preferences.dislikes, id];
    onUpdate({ dislikes: next, dislikeNone: false });
  };

  const toggleDislikeNone = () => {
    const nextNone = !preferences.dislikeNone;
    onUpdate({
      dislikeNone: nextNone,
      dislikes: nextNone ? [] : preferences.dislikes,
      customDislikes: nextNone ? [] : preferences.customDislikes,
    });
  };

  const addCustomDislike = () => {
    const trimmed = customDislikeText.trim();
    if (!trimmed) return;
    if (!preferences.customDislikes.includes(trimmed)) {
      onUpdate({
        customDislikes: [...preferences.customDislikes, trimmed],
        dislikeNone: false,
      });
    }
    setCustomDislikeText('');
    setShowCustomDislikeInput(false);
  };

  const removeCustomDislike = (item: string) => {
    onUpdate({
      customDislikes: preferences.customDislikes.filter((x) => x !== item),
    });
  };

  const toggleAllergy = (id: string) => {
    const exists = preferences.allergies.includes(id);
    const next = exists
      ? preferences.allergies.filter((x) => x !== id)
      : [...preferences.allergies, id];
    onUpdate({ allergies: next, allergyNone: false });
  };

  const toggleAllergyNone = () => {
    const nextNone = !preferences.allergyNone;
    onUpdate({
      allergyNone: nextNone,
      allergies: nextNone ? [] : preferences.allergies,
      customAllergies: nextNone ? [] : preferences.customAllergies,
    });
  };

  const addCustomAllergy = () => {
    const trimmed = customText.trim();
    if (!trimmed) return;
    if (!preferences.customAllergies.includes(trimmed)) {
      onUpdate({
        customAllergies: [...preferences.customAllergies, trimmed],
        allergyNone: false,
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

  const hasStep1Selection =
    preferences.dislikes.length > 0 ||
    preferences.customDislikes.length > 0 ||
    preferences.dislikeNone ||
    preferences.allergies.length > 0 ||
    preferences.customAllergies.length > 0 ||
    preferences.allergyNone;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-4 pb-28 flex flex-col">
      {/* Progress Section */}
      <div className="flex flex-col gap-1.5 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-primary font-extrabold tracking-wide uppercase">
            Step 1
          </span>
          <span className="text-[12px] text-primary font-bold tabular-nums">
            1 / 3 (35%)
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
          <div className="h-full bg-primary-container rounded-full w-1/3 transition-all duration-500 ease-out" />
        </div>
        <div className="mt-4 text-center">
          <h2 className="text-[28px] font-extrabold text-on-surface tracking-tight leading-[36px] text-center">
            이런 음식은 별로예요
          </h2>
        </div>
      </div>

      {/* Section 1: Disliked Food Types */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-primary text-[20px]">
              thumb_down
            </span>
            <h3 className="text-[18px] font-semibold text-on-surface">
              기피하는 음식 종류
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-on-surface-variant">
            중복 선택 가능
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {DISLIKE_OPTIONS.map((item) => {
            const active = preferences.dislikes.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleDislike(item.id)}
                className={`min-h-[44px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-[14px] transition-all active:scale-95 shadow-sm ${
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

          {preferences.customDislikes.map((custom) => (
            <button
              key={custom}
              type="button"
              onClick={() => removeCustomDislike(custom)}
              className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-primary-container text-on-primary-container text-[14px] font-bold transition-all active:scale-95 shadow-sm"
            >
              <span>🍽️</span>
              <span>{custom}</span>
              <span className="material-symbols-outlined text-[15px]">close</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowCustomDislikeInput((v) => !v)}
            className="min-h-[44px] flex items-center gap-1 px-3.5 py-2.5 rounded-full bg-surface-container-high text-primary text-[14px] font-bold transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>직접 입력</span>
          </button>
        </div>

        {showCustomDislikeInput && (
          <div className="flex items-center gap-2 mb-5">
            <input
              type="text"
              value={customDislikeText}
              onChange={(e) => setCustomDislikeText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomDislike();
                }
              }}
              placeholder="예: 고수, 오이, 마라"
              className="flex-1 min-h-[44px] bg-surface-container px-4 py-2.5 rounded-full text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-highest"
            />
            <button
              type="button"
              onClick={addCustomDislike}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container text-[12px] font-bold active:scale-95 transition-all"
            >
              추가
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={toggleDislikeNone}
          className={`w-full min-h-[48px] flex items-center justify-between p-3.5 rounded-[1rem] text-[14px] transition-all active:scale-[0.99] ${
            preferences.dislikeNone
              ? 'bg-tertiary-container text-on-tertiary-container font-bold'
              : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
          }`}
        >
          <div className="flex items-center gap-2.5">
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                  preferences.dislikeNone
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-highest text-on-surface-variant'
                }`}
              >
              <span className="material-symbols-outlined text-[15px]">check</span>
            </span>
            <span>없어요, 다 잘 먹어요!</span>
          </div>
        </button>
      </section>

      {/* Section 2: Allergy Filter */}
      <section className="flex flex-col bg-surface-container-low rounded-[2rem] p-4 shadow-sm mb-6">
        <div className="flex flex-col mb-5">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-secondary text-[20px]">
              warning
            </span>
            <h3 className="text-[18px] font-semibold text-on-surface">
              알레르기가 있어요
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-5">
          {ALLERGY_OPTIONS.map((item) => {
            const active = preferences.allergies.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleAllergy(item.id)}
                className={`min-h-[44px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-[14px] transition-all active:scale-95 shadow-sm ${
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
              className="min-h-[44px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-primary-container text-on-primary-container text-[14px] font-bold transition-all active:scale-95 shadow-sm"
            >
              <span>🍽️</span>
              <span>{custom}</span>
              <span className="material-symbols-outlined text-[15px]">close</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowCustomInput((v) => !v)}
            className="min-h-[44px] flex items-center gap-1 px-3.5 py-2.5 rounded-full bg-surface-container-high text-primary text-[14px] font-bold transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>직접 입력</span>
          </button>
        </div>

        {showCustomInput && (
          <div className="flex items-center gap-2 mb-5">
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
              className="flex-1 min-h-[44px] bg-surface-container px-4 py-2.5 rounded-full text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-highest"
            />
            <button
              type="button"
              onClick={addCustomAllergy}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container text-[12px] font-bold active:scale-95 transition-all"
            >
              추가
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={toggleAllergyNone}
          className={`w-full min-h-[48px] flex items-center justify-between p-3.5 rounded-[1rem] text-[14px] transition-all active:scale-[0.99] ${
            preferences.allergyNone
              ? 'bg-tertiary-container text-on-tertiary-container font-bold'
              : 'bg-surface-container text-on-surface font-semibold hover:bg-surface-container-high'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                preferences.allergyNone
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-highest text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">check</span>
            </span>
            <span>알레르기가 전혀 없어요</span>
          </div>
        </button>
      </section>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 p-5 bg-gradient-to-t from-surface via-surface/95 to-transparent pb-safe pointer-events-none z-40">
        <div className="w-full max-w-lg mx-auto pointer-events-auto">
          <button
            type="button"
            disabled={!hasStep1Selection}
            onClick={onNext}
            className={`w-full py-4 px-6 rounded-full text-[14px] font-bold shadow-md flex items-center justify-center gap-2 transition-all duration-150 ${
              hasStep1Selection
                ? 'bg-primary-container text-on-primary hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg active:translate-y-0.5 active:scale-95'
                : 'bg-surface-container-highest text-on-surface-variant/50 cursor-not-allowed'
            }`}
          >
            <span>다음 (1/3)</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface OnboardingStep2Props {
  preferences: UserPreferences;
  onUpdate: (patch: Partial<UserPreferences>) => void;
  onNext: () => void;
}

export function OnboardingStep2Screen({
  preferences,
  onUpdate,
  onNext,
}: OnboardingStep2Props) {
  const [shakingId, setShakingId] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    const exists = preferences.categories.includes(id);
    if (exists) {
      onUpdate({ categories: preferences.categories.filter((c) => c !== id) });
    } else {
      if (preferences.categories.length >= 3) {
        setShakingId(id);
        setTimeout(() => setShakingId(null), 350);
        return;
      }
      onUpdate({ categories: [...preferences.categories, id] });
    }
  };

  const count = preferences.categories.length;

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-4 pb-28 flex flex-col">
      <section className="flex flex-col gap-y-3 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-primary font-extrabold tracking-wide uppercase">
            Step 2
          </span>
          <span className="text-[12px] text-primary font-bold tabular-nums">
            2 / 3 (65%)
          </span>
        </div>
        <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
          <div
            className="bg-primary-container h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: '66.6%' }}
          />
        </div>
        <div className="flex flex-col gap-y-2 mt-3 text-center">
          <h2 className="text-[28px] font-extrabold text-on-surface tracking-tight leading-[36px] text-center">
            주로 끌리는 음식이
            <br />
            무엇인가요?
          </h2>
          <p className="text-[14px] text-primary font-semibold text-center">
            (최대 3개선택)
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
        {CATEGORY_OPTIONS.map((cat) => {
          const selected = preferences.categories.includes(cat.id);
          const isShaking = shakingId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => toggleCategory(cat.id)}
              className={`text-left relative flex items-center justify-between p-4 rounded-[2rem] transition-all duration-200 active:scale-[0.99] border-2 ${
                selected
                  ? 'bg-surface-container-lowest border-primary-container shadow-[0_8px_22px_-6px_rgba(236,104,9,0.22)]'
                  : 'bg-surface-container-lowest border-outline-variant/50 shadow-sm hover:bg-surface-container-low'
              } ${isShaking ? 'animate-shake-gentle' : ''}`}
            >
              <div className="flex items-center gap-4 min-w-0 flex-1 pr-2">
                <div className="relative w-16 h-16 rounded-[1.25rem] overflow-hidden shrink-0 bg-surface-container">
                  <SafeImage
                    src={cat.imageUrl}
                    alt={cat.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon={cat.icon}
                  />
                  <div className="absolute bottom-1 right-1 bg-surface-bright/90 rounded-full p-1 leading-none shadow-sm">
                    <span
                      className={`material-symbols-outlined icon-filled text-[16px] ${cat.iconColorClass}`}
                    >
                      {cat.icon}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col min-w-0 justify-center">
                  <span className="text-[18px] font-semibold text-on-surface">
                    {cat.name}
                  </span>
                </div>
              </div>
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  selected
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-high text-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[18px] font-bold">
                  check
                </span>
              </div>
            </button>
          );
        })}
      </section>

      <div className="fixed bottom-0 inset-x-0 p-5 bg-gradient-to-t from-surface via-surface/95 to-transparent z-40 pointer-events-none pb-safe">
        <div className="w-full max-w-lg mx-auto pointer-events-auto">
          <button
            type="button"
            disabled={count === 0}
            onClick={onNext}
            className={`w-full py-4 px-6 rounded-full text-[14px] font-bold shadow-md flex items-center justify-center gap-2 transition-all duration-150 ${
              count > 0
                ? 'bg-primary-container text-on-primary hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg active:translate-y-0.5 active:scale-95'
                : 'bg-surface-container-highest text-on-surface-variant/50 cursor-not-allowed'
            }`}
          >
            <span>
              {count > 0 ? '다음 (2/3)' : '카테고리를 선택해주세요'}
            </span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface OnboardingStep3Props {
  preferences: UserPreferences;
  onUpdate: (patch: Partial<UserPreferences>) => void;
  onComplete: () => void;
}

export function OnboardingStep3Screen({
  preferences,
  onUpdate,
  onComplete,
}: OnboardingStep3Props) {
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const togglePriority = (id: string) => {
    const exists = preferences.priorities.includes(id);
    if (exists) {
      onUpdate({
        priorities: preferences.priorities.filter((p) => p !== id),
      });
    } else {
      if (preferences.priorities.length >= 3) {
        setShakingId(id);
        setTimeout(() => setShakingId(null), 350);
        return;
      }
      onUpdate({
        priorities: [...preferences.priorities, id],
      });
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdate({ hasCompletedOnboarding: true });
      setIsSaving(false);
      onComplete();
    }, 450);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-5 pt-4 pb-28 flex flex-col">
      <section className="flex flex-col gap-2 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-primary font-extrabold tracking-wide uppercase">
            Step 3
          </span>
          <span className="text-[12px] text-primary font-bold tabular-nums">
            3 / 3 (100%)
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
          <div className="h-full rounded-full bg-primary-container transition-all duration-500 ease-out w-full" />
        </div>
        <div className="mt-3 flex flex-col gap-1.5 text-center">
          <h2 className="text-[28px] font-extrabold text-on-surface tracking-tight leading-[36px] text-center">
            한끼를 고를 때
            <br />
            무엇이 가장 중요한가요?
          </h2>
          <p className="text-[14px] text-primary font-semibold text-center">
            (최대 3개 선택)
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-[12px] text-on-surface font-bold">선택된 기준</span>
          <span className="text-[12px] text-secondary font-bold tabular-nums">
            {preferences.priorities.length} / 3 선택됨
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {PRIORITY_OPTIONS.map((item) => {
            const selected = preferences.priorities.includes(item.id);
            const isShaking = shakingId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePriority(item.id)}
                className={`w-full text-left p-3.5 rounded-[1.25rem] transition-all duration-200 flex items-center justify-between shadow-sm active:scale-[0.99] border-2 ${
                  selected
                    ? 'bg-surface-container-lowest border-primary-container'
                    : 'bg-surface-container-low border-transparent hover:bg-surface-container'
                } ${isShaking ? 'animate-shake-gentle' : ''}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      selected
                        ? 'bg-primary-container text-on-primary-container shadow-inner'
                        : 'bg-surface-container-highest text-on-surface'
                    }`}
                  >
                    <span className="text-[20px]">{item.emoji}</span>
                  </div>
                  <div className="flex flex-col min-w-0 justify-center">
                    <span className="text-[16px] font-semibold text-on-surface truncate">
                      {item.title}
                    </span>
                  </div>
                </div>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    selected
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-high text-transparent'
                  }`}
                >
                  {selected && (
                    <span className="material-symbols-outlined icon-filled text-[18px]">
                      check
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="fixed bottom-0 inset-x-0 p-5 bg-gradient-to-t from-surface via-surface/95 to-transparent pb-safe pointer-events-none z-40">
        <div className="w-full max-w-lg mx-auto pointer-events-auto">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary text-[14px] font-bold shadow-md flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg active:translate-y-0.5 active:scale-95"
          >
            <span>{isSaving ? '메뉴 취향 조합 중... 🥣' : '취향 저장'}</span>
            {!isSaving && (
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

interface OnboardingCompleteProps {
  onGoRecommend: () => void;
  onEditPreferences: () => void;
}

export function OnboardingCompleteScreen({
  onGoRecommend,
  onEditPreferences,
}: OnboardingCompleteProps) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-10 flex flex-col items-center justify-center text-center">
      <div className="relative flex items-center justify-center mb-8 mt-4 w-36 h-36">
        <div
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#FAA264]/70 animate-complete-ring-spin pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-32 h-32 rounded-full bg-primary-fixed flex items-center justify-center shadow-sm animate-complete-pulse">
          <div className="w-24 h-24 rounded-full bg-primary-container flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(236,104,9,0.45)]">
            <span className="material-symbols-outlined icon-filled text-on-primary text-[48px]">
              check
            </span>
          </div>
        </div>
        <div className="absolute -top-1 -right-1 w-10 h-10 rounded-full bg-[#FAA264] flex items-center justify-center shadow-sm animate-complete-badge-a">
          <span className="material-symbols-outlined icon-filled text-[#2A1405] text-[20px]">
            restaurant
          </span>
        </div>
        <div className="absolute -bottom-1 -left-2 w-9 h-9 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center shadow-sm animate-complete-badge-b">
          <span className="material-symbols-outlined icon-filled text-primary text-[17px]">
            favorite
          </span>
        </div>
      </div>

      <h2 className="text-[28px] font-extrabold text-on-surface mb-2 leading-[36px] text-balance">
        취향이 저장되었습니다.
      </h2>

      <div className="w-full pt-8 pb-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onGoRecommend}
          className="w-full h-14 rounded-full bg-primary-container text-on-primary text-[14px] font-bold shadow-[0_8px_22px_-6px_rgba(236,104,9,0.45)] hover:-translate-y-0.5 hover:scale-[1.02] hover:brightness-110 hover:shadow-lg active:translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <span>메뉴 추천받기</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>

        <button
          type="button"
          onClick={onEditPreferences}
          className="w-full h-12 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant text-[14px] font-bold hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-sm active:translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[18px]">edit</span>
          <span>취향 수정하기</span>
        </button>
      </div>
    </div>
  );
}
