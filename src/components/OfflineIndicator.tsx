import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-inverse-surface px-3.5 py-2 text-[12px] font-semibold text-inverse-on-surface shadow-lg pointer-events-none"
    >
      <span className="h-2 w-2 rounded-full bg-primary-fixed-dim animate-pulse" />
      <span>오프라인 모드 — 저장된 데이터로 이용 중</span>
    </div>
  );
}
