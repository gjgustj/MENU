interface HomeScreenProps {
  onStartRecommendation: () => void;
}

export function HomeScreen({ onStartRecommendation }: HomeScreenProps) {
  return (
    <div className="w-full max-w-md mx-auto px-5 py-8 flex-1 flex flex-col justify-between min-h-[calc(100dvh-4rem)]">
      {/* Centered Headline */}
      <div
        className="pt-2 text-center animate-home-cascade"
        style={{ animationDelay: '0ms' }}
      >
        <h2 className="text-[28px] md:text-[34px] font-extrabold text-on-surface tracking-tight leading-[1.3] text-balance">
          오늘 하루,
          <br />
          <span className="text-primary underline decoration-[#FAA264] decoration-wavy decoration-2 underline-offset-4">
            무엇을 먹을까요?
          </span>
        </h2>
      </div>

      {/* Centered Illustration */}
      <div
        className="relative w-full flex-1 flex items-center justify-center my-4 animate-home-cascade"
        style={{ animationDelay: '260ms' }}
      >
        <div className="absolute w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(250,162,100,0.22)_0%,transparent_70%)] pointer-events-none" />
        <img
          src="/assets/aistudio/____dea26cc0.png"
          alt="오늘 무엇을 먹을지 고민하는 일러스트"
          className="relative w-64 h-64 sm:w-72 sm:h-72 object-contain mix-blend-multiply select-none"
          draggable={false}
        />
      </div>

      {/* Primary CTA Only */}
      <div
        className="pb-4 animate-home-cascade"
        style={{ animationDelay: '520ms' }}
      >
        <button
          type="button"
          onClick={onStartRecommendation}
          className="no-hover-scale w-full py-4 px-6 rounded-full bg-primary-container text-on-primary text-[14px] font-bold shadow-[0_10px_24px_-6px_rgba(236,104,9,0.45)] flex items-center justify-center gap-2 transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_14px_28px_-6px_rgba(236,104,9,0.58)] active:translate-y-0.5 active:scale-95"
        >
          <span>맞춤 추천 시작하기</span>
          <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
