import { useState } from 'react';
import { AI_QUIZ_POOL } from '../data/foodCatalog';
import { UserPreferences } from '../types/food';
import { SafeImage } from './SafeImage';

interface AiRecommendScreenProps {
  preferences: UserPreferences;
  onConfirmDish: (dishName: string, icon: string) => void;
  onViewMap: (dishName: string) => void;
  onShowToast: (msg: string) => void;
}

export function AiRecommendScreen({
  preferences,
  onConfirmDish,
  onViewMap,
  onShowToast,
}: AiRecommendScreenProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<0 | 1>(1);
  const [isSaved, setIsSaved] = useState(false);

  const currentQuiz = AI_QUIZ_POOL[roundIdx];
  const currentResult = currentQuiz.resultsByChoice[selectedChoice];

  const handleSelectChoice = (choiceIdx: 0 | 1) => {
    setSelectedChoice(choiceIdx);
    setIsSaved(false);
    const chosenDish = currentQuiz.resultsByChoice[choiceIdx];
    onShowToast(`취향 분석 완료: ${chosenDish.name}`);
  };

  const handleResetAndShuffle = () => {
    const nextRound = (roundIdx + 1) % AI_QUIZ_POOL.length;
    setRoundIdx(nextRound);
    setSelectedChoice(1);
    setIsSaved(false);
    onShowToast('새로운 질문과 추천 메뉴가 로드되었습니다.');
  };

  const handleSave = () => {
    if (!isSaved) {
      setIsSaved(true);
      onConfirmDish(currentResult.name, currentResult.icon);
    } else {
      onShowToast('이미 도감에 등록된 메뉴입니다.');
    }
  };

  const personalizedSuffix =
    preferences.hasCompletedOnboarding && !preferences.allergyNone && preferences.allergies.length > 0
      ? ` (${preferences.allergies.slice(0, 2).join(', ')} 알레르기 제외 반영)`
      : '';

  return (
    <div className="w-full max-w-4xl mx-auto px-5 py-4 pb-12 flex flex-col gap-4">
      {/* Step Progress Indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-primary font-bold uppercase tracking-wider">
            빠른질문 3개
          </span>
          <span className="text-[12px] text-on-surface font-bold tabular-nums">
            {roundIdx + 1} / {AI_QUIZ_POOL.length}
          </span>
        </div>
        <div className="w-32 h-2 bg-surface-container-high rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-container rounded-full transition-all duration-500"
            style={{
              width: `${((roundIdx + 1) / AI_QUIZ_POOL.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Balance Game Card */}
        <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-5 shadow-[0_8px_24px_-4px_rgba(151,51,45,0.06)] flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-primary font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[15px]">tune</span>
              취향 밸런스 선택
            </span>
            <span className="text-[11px] font-semibold text-on-surface-variant">
              즉시 분석
            </span>
          </div>

          <h2 className="text-[18px] font-semibold text-on-surface text-balance">
            {currentQuiz.title}
          </h2>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleSelectChoice(0)}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl active:scale-[0.98] transition-all text-center gap-2.5 border-2 ${
                selectedChoice === 0
                  ? 'bg-primary-fixed/40 border-primary-container'
                  : 'bg-surface-container hover:bg-surface-container-high border-transparent'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-primary-container/20 group-hover:bg-primary-container/30 flex items-center justify-center text-primary transition-all">
                <span className="material-symbols-outlined text-[26px]">
                  {currentQuiz.options[0].icon}
                </span>
              </div>
              <span className="text-[14px] font-bold text-on-surface">
                {currentQuiz.options[0].label}
              </span>
              <span className="text-[12px] text-on-surface-variant">
                {currentQuiz.options[0].sub}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectChoice(1)}
              className={`group flex flex-col items-center justify-center p-4 rounded-2xl active:scale-[0.98] transition-all text-center gap-2.5 border-2 ${
                selectedChoice === 1
                  ? 'bg-secondary-fixed/40 border-secondary-container'
                  : 'bg-surface-container hover:bg-surface-container-high border-transparent'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-secondary-container/20 group-hover:bg-secondary-container/30 flex items-center justify-center text-secondary transition-all">
                <span className="material-symbols-outlined text-[26px]">
                  {currentQuiz.options[1].icon}
                </span>
              </div>
              <span className="text-[14px] font-bold text-on-surface">
                {currentQuiz.options[1].label}
              </span>
              <span className="text-[12px] text-on-surface-variant">
                {currentQuiz.options[1].sub}
              </span>
            </button>
          </div>
        </div>

        {/* Main Dish Showcase Card */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_12px_28px_-6px_rgba(151,51,45,0.08)] flex flex-col gap-4">
            <div className="relative w-full h-52 md:h-60 rounded-2xl overflow-hidden shadow-inner">
              <SafeImage
                src={currentResult.imageUrl}
                alt={currentResult.name}
                className="w-full h-full object-cover"
                fallbackIcon={currentResult.icon}
              />
              <div className="absolute top-3 left-3 bg-inverse-surface/85 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-inverse-on-surface text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[14px] text-primary-container">
                  local_fire_department
                </span>
                <span className="tabular-nums">{currentResult.calories}</span>
              </div>
              <div className="absolute top-3 right-3 bg-surface-bright/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-[11px] font-semibold text-on-surface">
                <span className="text-secondary font-bold">
                  {currentResult.priceTier}
                </span>
                <span className="text-on-surface-variant">
                  {currentResult.priceNote}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[12px] font-semibold text-primary">
                {currentResult.category}
              </span>
              <h3 className="text-[24px] text-on-surface font-bold tracking-tight">
                {currentResult.name}
              </h3>
            </div>

            {/* AI Reason Box */}
            <div className="bg-surface-container-low rounded-2xl p-4 flex gap-3 items-start">
              <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[16px]">
                  psychology
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[12px] text-primary block mb-1 font-bold">
                  오늘 이 메뉴를 추천하는 이유
                </span>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  {currentResult.reason}
                  {personalizedSuffix}
                </p>
              </div>
            </div>

            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-on-surface-variant font-medium px-1">
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  timer
                </span>
                {currentResult.waitTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  location_on
                </span>
                {currentResult.nearbyCount}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">
                  sentiment_very_satisfied
                </span>
                {currentResult.reorderRate}
              </span>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleResetAndShuffle}
              className="flex-1 h-14 rounded-full bg-surface-container hover:bg-surface-container-high active:scale-[0.98] text-on-surface flex items-center justify-center gap-2 text-[14px] font-bold transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px] text-primary">
                autorenew
              </span>
              <span>다시 하기</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className={`flex-[1.6] h-14 rounded-full active:scale-[0.98] flex items-center justify-center gap-2 text-[14px] font-bold transition-all ${
                isSaved
                  ? 'bg-tertiary hover:bg-tertiary/90 text-on-tertiary shadow-md'
                  : 'bg-primary hover:bg-primary/95 text-on-primary shadow-[0_8px_20px_-4px_rgba(132,84,0,0.3)]'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isSaved ? 'check_circle' : 'bookmark_add'}
              </span>
              <span>
                {isSaved ? '도감 저장 완료!' : '이 메뉴로 결정 (도감 저장)'}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onViewMap(currentResult.name)}
            className="w-full h-12 rounded-full bg-surface-container-low hover:bg-surface-container text-primary text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined icon-filled text-[18px]">
              map
            </span>
            <span>'{currentResult.name}' 주변 맛집 지도 보기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
