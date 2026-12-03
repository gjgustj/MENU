import { AppScreen } from '../types/food';

interface ModeHubScreenProps {
  onSelectMode: (screen: AppScreen) => void;
}

export function ModeHubScreen({ onSelectMode }: ModeHubScreenProps) {
  return (
    <div className="w-full max-w-3xl mx-auto px-5 py-6 pb-12 flex flex-col">
      <div className="flex flex-col space-y-2 mb-6">
        <h2 className="text-[24px] md:text-[30px] font-bold text-on-surface leading-tight tracking-tight text-balance">
          어떤 방식으로
          <br />
          오늘의 메뉴를 정해볼까요?
        </h2>
        <p className="text-sm text-on-surface-variant">
          재미있는 미니게임부터 AI 밸런스 취향 분석까지 골라보세요.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        {/* 1. 랜덤 룰렛 */}
        <button
          type="button"
          onClick={() => onSelectMode('roulette')}
          className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(151,51,45,0.06)] hover:border-primary-container border-2 border-transparent transition-all duration-200 active:scale-95 active:bg-primary-fixed text-left overflow-hidden"
        >
          <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-16 h-16 animate-[spin_12s_linear_infinite]"
              fill="none"
              viewBox="0 0 100 100"
            >
              <circle cx="50" cy="50" fill="#FDFBF7" r="46" />
              <path d="M50 50L50 4A46 46 0 0 1 96 50Z" fill="#EBA239" />
              <path d="M50 50L96 50A46 46 0 0 1 50 96Z" fill="#FE8075" />
              <path d="M50 50L50 96A46 46 0 0 1 4 50Z" fill="#BED052" />
              <path d="M50 50L4 50A46 46 0 0 1 50 4Z" fill="#FFB95B" />
              <circle cx="50" cy="50" fill="#FFFFFF" r="14" />
              <circle cx="50" cy="50" fill="#845400" r="7" />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
              <span className="material-symbols-outlined icon-filled text-primary text-[20px]">
                restaurant
              </span>
            </div>
          </div>
          <div className="w-full text-center mt-2">
            <h3 className="text-[16px] text-on-surface font-bold leading-tight">
              랜덤 룰렛
            </h3>
          </div>
        </button>

        {/* 2. 사다리타기 */}
        <button
          type="button"
          onClick={() => onSelectMode('ladder')}
          className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(151,51,45,0.06)] hover:border-primary-container border-2 border-transparent transition-all duration-200 active:scale-95 active:bg-primary-fixed text-left overflow-hidden"
        >
          <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center p-2 my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
            <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 60 60">
              <line stroke="#847463" strokeLinecap="round" strokeWidth="3" x1="14" x2="14" y1="8" y2="52" />
              <line stroke="#847463" strokeLinecap="round" strokeWidth="3" x1="30" x2="30" y1="8" y2="52" />
              <line stroke="#847463" strokeLinecap="round" strokeWidth="3" x1="46" x2="46" y1="8" y2="52" />
              <line stroke="#EBA239" strokeLinecap="round" strokeWidth="3" x1="14" x2="30" y1="18" y2="18" />
              <line stroke="#FE8075" strokeLinecap="round" strokeWidth="3" x1="30" x2="46" y1="30" y2="30" />
              <line stroke="#586400" strokeLinecap="round" strokeWidth="3" x1="14" x2="30" y1="42" y2="42" />
              <circle cx="14" cy="8" fill="#A33C35" r="4" />
              <circle cx="46" cy="52" fill="#EBA239" r="5" />
            </svg>
          </div>
          <div className="w-full text-center mt-2">
            <h3 className="text-[16px] text-on-surface font-bold leading-tight">
              사다리타기
            </h3>
          </div>
        </button>

        {/* 3. 두근두근 제비뽑기 */}
        <button
          type="button"
          onClick={() => onSelectMode('draw')}
          className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(151,51,45,0.06)] hover:border-primary-container border-2 border-transparent transition-all duration-200 active:scale-95 active:bg-primary-fixed text-left overflow-hidden"
        >
          <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
            <div className="relative w-11 h-12 bg-secondary-fixed rounded-lg flex flex-col items-center justify-center shadow-sm -rotate-6">
              <span className="text-[18px] text-secondary font-bold">?</span>
              <span className="text-[8px] font-bold text-on-secondary-fixed tracking-wider">
                LUCKY
              </span>
            </div>
            <div className="absolute w-11 h-12 bg-primary-fixed-dim rounded-lg flex flex-col items-center justify-center shadow-md rotate-12 translate-x-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                cookie
              </span>
            </div>
          </div>
          <div className="w-full text-center mt-2">
            <h3 className="text-[16px] text-on-surface font-bold leading-tight">
              두근두근 제비뽑기
            </h3>
          </div>
        </button>

        {/* 4. AI 추천 게임 */}
        <button
          type="button"
          onClick={() => onSelectMode('ai-recommend')}
          className="group relative flex flex-col items-center justify-between p-4 aspect-square rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_-4px_rgba(151,51,45,0.06)] hover:border-primary-container border-2 border-transparent transition-all duration-200 active:scale-95 active:bg-primary-fixed text-left overflow-hidden"
        >
          <div className="relative w-20 h-20 rounded-2xl bg-surface-container-low flex items-center justify-center my-auto shadow-sm group-hover:scale-105 transition-transform duration-200">
            <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-on-primary-container text-[32px]">
                psychology_alt
              </span>
            </div>
          </div>
          <div className="w-full text-center mt-2">
            <h3 className="text-[16px] text-on-surface font-bold leading-tight">
              AI 추천 게임
            </h3>
          </div>
        </button>
      </div>
    </div>
  );
}
