interface HomeScreenProps {
  onStartRecommendation: () => void;
}

export function HomeScreen({ onStartRecommendation }: HomeScreenProps) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-8 flex-1 flex flex-col justify-between min-h-[calc(100dvh-4rem)]">
      {/* Centered Headline */}
      <div className="pt-2 text-center">
        <h2 className="text-[28px] md:text-[34px] font-extrabold text-on-surface tracking-tight leading-[1.3] text-balance">
          오늘 하루,
          <br />
          <span className="text-primary underline decoration-primary-container decoration-wavy decoration-2 underline-offset-4">
            무엇을 먹을까요?
          </span>
        </h2>
      </div>

      {/* Empty Reserved Image Space */}
      <div
        aria-hidden="true"
        className="w-full aspect-square my-6 rounded-[2rem]"
      />

      {/* Primary CTA Only */}
      <div className="pb-4">
        <button
          type="button"
          onClick={onStartRecommendation}
          className="group w-full py-4 px-6 rounded-full text-[15px] font-bold text-white transition-all duration-200 flex items-center justify-center gap-2 relative overflow-hidden shadow-[0_4px_14px_-1px_rgba(234,88,12,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:brightness-105 active:scale-[0.98]"
          style={{
            background:
              'linear-gradient(135deg, rgb(245, 158, 11) 0%, rgb(234, 88, 12) 100%)',
          }}
        >
          <span className="relative z-10 font-bold tracking-wide">
            맞춤 추천 시작하기
          </span>
          <span className="material-symbols-outlined relative z-10 text-[20px] transition-transform duration-200 group-hover:translate-x-1 font-bold">
            arrow_forward
          </span>
        </button>
      </div>
    </div>
  );
}
