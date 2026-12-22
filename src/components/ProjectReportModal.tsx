import { useEffect, useMemo, useRef, useState } from 'react';
import projectReportRaw from '../data/projectReport.html?raw';

interface ProjectReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloaded?: (format: 'html' | 'pdf') => void;
}

export function ProjectReportModal({
  isOpen,
  onClose,
  onDownloaded,
}: ProjectReportModalProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isFrameReady, setIsFrameReady] = useState(false);
  const [downloadingFormat, setDownloadingFormat] = useState<'html' | 'pdf' | null>(
    null
  );

  // Hide the standalone HTML's floating toolbar inside the modal and ensure the mascot URL resolves in srcDoc
  const modalHtml = useMemo(() => {
    const injectStyle =
      '<style>.toolbar{display:none!important;}body{background:#f5f2eb;}</style></head>';
    const origin =
      typeof window !== 'undefined' ? window.location.origin : '';
    return projectReportRaw
      .replace('</head>', injectStyle)
      .replace('/pwa-192x192.png', `${origin}/pwa-192x192.png`);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setIsFrameReady(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handlePrint = () => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.focus();
      win.print();
    }
  };

  const handleDownloadPdf = async () => {
    if (downloadingFormat) return;
    setDownloadingFormat('pdf');
    try {
      const res = await fetch('/what_to_eat_report.pdf');
      if (!res.ok) {
        handlePrint();
        return;
      }
      const blob = await res.blob();
      triggerDownload(blob, '오늘뭐먹지_프로젝트_보고서.pdf');
      onDownloaded?.('pdf');
    } catch {
      handlePrint();
    } finally {
      setDownloadingFormat(null);
    }
  };

  const handleDownloadHtml = async () => {
    if (downloadingFormat) return;
    setDownloadingFormat('html');
    try {
      let downloadableHtml = projectReportRaw;

      // Embed mascot PNG as base64 data URI so the downloaded HTML opens offline cleanly anywhere
      try {
        const res = await fetch('/pwa-192x192.png');
        if (res.ok) {
          const blob = await res.blob();
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error('read failed'));
            reader.readAsDataURL(blob);
          });
          downloadableHtml = downloadableHtml.replace('/pwa-192x192.png', dataUrl);
        }
      } catch {
        downloadableHtml = downloadableHtml.replace(
          '/pwa-192x192.png',
          `${window.location.origin}/pwa-192x192.png`
        );
      }

      const fileBlob = new Blob([downloadableHtml], {
        type: 'text/html;charset=utf-8',
      });
      triggerDownload(fileBlob, '오늘뭐먹지_프로젝트_보고서.html');
      onDownloaded?.('html');
    } finally {
      setDownloadingFormat(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-viewer-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[92dvh] sm:h-[90dvh] rounded-[1.5rem] sm:rounded-[1.75rem] bg-surface-container-lowest border border-outline-variant/70 shadow-2xl flex flex-col overflow-hidden animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-3.5 sm:px-6 py-3 bg-surface border-b border-outline-variant/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined icon-filled text-[20px]">
                  description
                </span>
              </span>
              <div className="min-w-0">
                <h2
                  id="report-viewer-title"
                  className="text-[15px] sm:text-[16px] font-extrabold text-on-surface truncate"
                >
                  프로젝트 종합 정리 보고서
                </h2>
                <p className="text-[11px] text-on-surface-variant truncate">
                  A4 2페이지 · 인쇄 및 PDF · HTML 다운로드 지원
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="보고서 뷰어 닫기"
              onClick={onClose}
              className="sm:hidden w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant flex items-center justify-center transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              disabled={!isFrameReady}
              aria-label="보고서 인쇄"
              className="flex-1 sm:flex-none justify-center h-9 sm:h-10 px-3 sm:px-3.5 rounded-full bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/70 text-on-surface text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px] text-primary">
                print
              </span>
              <span>인쇄</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingFormat !== null}
              aria-label="PDF 다운로드"
              className="flex-1 sm:flex-none justify-center h-9 sm:h-10 px-3 sm:px-3.5 rounded-full bg-surface-container-lowest hover:bg-surface-container border border-primary/30 text-on-surface text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-60 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px] text-primary">
                picture_as_pdf
              </span>
              <span>{downloadingFormat === 'pdf' ? '준비 중...' : 'PDF 저장'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={downloadingFormat !== null}
              aria-label="HTML 다운로드"
              className="flex-1 sm:flex-none justify-center h-9 sm:h-10 px-3 sm:px-4 rounded-full bg-primary-container text-on-primary text-xs font-bold flex items-center gap-1.5 shadow-sm hover:brightness-110 transition-all disabled:opacity-60 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[17px]">
                download
              </span>
              <span>{downloadingFormat === 'html' ? '준비 중...' : 'HTML 저장'}</span>
            </button>

            <button
              type="button"
              aria-label="보고서 뷰어 닫기"
              onClick={onClose}
              className="hidden sm:flex w-10 h-10 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant items-center justify-center transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Rendered Report Container */}
        <div className="relative flex-1 min-h-0 bg-[#f5f2eb] overflow-hidden">
          {!isFrameReady && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-on-surface-variant text-xs font-semibold">
              <span className="material-symbols-outlined text-[28px] text-primary animate-pulse">
                article
              </span>
              <span>보고서를 불러오는 중입니다...</span>
            </div>
          )}
          <iframe
            ref={iframeRef}
            title="오늘 뭐 먹지? 프로젝트 종합 보고서"
            srcDoc={modalHtml}
            onLoad={() => setIsFrameReady(true)}
            className="w-full h-full border-0 bg-[#f5f2eb]"
          />
        </div>
      </div>
    </div>
  );
}
