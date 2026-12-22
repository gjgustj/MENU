import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="h-11 px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0 border border-primary/25 bg-primary-fixed/80 hover:bg-primary-fixed text-on-primary-fixed hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:translate-y-0.5 active:scale-95"
      >
        <span className="material-symbols-outlined text-[18px] text-primary">
          download
        </span>
        <span>앱 설치</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="h-11 px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all whitespace-nowrap shrink-0 border border-primary/25 bg-primary-fixed/80 hover:bg-primary-fixed text-on-primary-fixed hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:translate-y-0.5 active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px] text-primary">
            install_mobile
          </span>
          <span>앱 설치</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-[2rem] bg-surface-container-lowest p-6 shadow-2xl border border-outline-variant/60 text-left animate-modal-pop"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[18px] font-extrabold text-on-surface">
                  홈 화면에 앱 추가
                </h3>
                <button
                  type="button"
                  aria-label="닫기"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
              <ol className="space-y-2.5 text-[14px] text-on-surface-variant leading-relaxed mb-5">
                <li>
                  1. Safari 하단 또는 상단 바의{' '}
                  <strong className="text-on-surface">공유</strong> 버튼을 누르세요.
                </li>
                <li>
                  2. 아래로 내려{' '}
                  <strong className="text-on-surface">홈 화면에 추가</strong>를 선택하세요.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-3.5 rounded-full bg-primary-container text-on-primary text-[14px] font-bold shadow-md"
              >
                확인
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
