import homeSpoonChefImg from '../assets/images/home_spoon_chef.png';

interface HomeScreenProps {
  onStartRecommendation: () => void;
}

const SPOON_SPARKLES = [
  { top: '2%', left: '34%', size: 22, color: '#FFD166', delay: '0s', duration: '2.3s', kind: 'star' as const },
  { top: '-2%', left: '6%', size: 20, color: '#EC6809', delay: '0.45s', duration: '2.5s', kind: 'star' as const },
  { top: '16%', left: '-3%', size: 17, color: '#FAA264', delay: '0.9s', duration: '2.2s', kind: 'star' as const },
  { top: '14%', left: '14%', size: 14, color: '#FFF3B0', delay: '1.15s', duration: '2.1s', kind: 'dot' as const },
  { top: '36%', left: '-1%', size: 19, color: '#FFD166', delay: '1.5s', duration: '2.4s', kind: 'star' as const },
  { top: '47%', left: '14%', size: 15, color: '#EC6809', delay: '0.7s', duration: '2.2s', kind: 'star' as const },
  { top: '58%', left: '24%', size: 12, color: '#FAA264', delay: '1.85s', duration: '2.3s', kind: 'dot' as const },
];

export function HomeScreen({ onStartRecommendation }: HomeScreenProps) {
  return (
    <div className="w-full max-w-md mx-auto h-full px-5 py-4 sm:py-6 pb-6 sm:pb-8 flex flex-col justify-between overflow-hidden">
      {/* Centered Headline */}
      <div
        className="pt-1 text-center animate-home-cascade shrink-0"
        style={{ animationDelay: '0ms' }}
      >
        <h2 className="text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-on-surface tracking-tight leading-[1.28] text-balance">
          오늘 하루,
          <br />
          <span className="text-primary underline decoration-[#FAA264] decoration-wavy decoration-2 underline-offset-4">
            무엇을 먹을까요?
          </span>
        </h2>
      </div>

      {/* Centered Illustration */}
      <div
        className="relative w-full flex-1 min-h-0 flex items-center justify-center my-1 animate-home-cascade"
        style={{ animationDelay: '260ms' }}
      >
        <div className="absolute w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(250,162,100,0.24)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative w-[min(74vw,296px)] sm:w-[348px] aspect-square animate-chef-idle select-none">
          <img
            src={homeSpoonChefImg}
            alt="숟가락을 든 귀여운 요리사 마스코트"
            className="w-full h-full object-contain select-none"
            draggable={false}
          />
          {SPOON_SPARKLES.map((sparkle, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="absolute pointer-events-none animate-spoon-sparkle"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                width: sparkle.size,
                height: sparkle.size,
                animationDelay: sparkle.delay,
                animationDuration: sparkle.duration,
                filter: `drop-shadow(0 0 5px ${sparkle.color}99)`,
              }}
            >
              {sparkle.kind === 'star' ? (
                <svg viewBox="0 0 24 24" className="w-full h-full" fill={sparkle.color}>
                  <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
                </svg>
              ) : (
                <span
                  className="block w-full h-full rounded-full"
                  style={{
                    background: `radial-gradient(circle, #ffffff 0%, ${sparkle.color} 65%, transparent 100%)`,
                  }}
                />
              )}
            </span>
          ))}
        </div>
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
