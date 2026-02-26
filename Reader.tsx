'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useReadProgress } from '@/hooks/useLocalStorage';
import clsx from 'clsx';

interface ReaderPage {
  url: string;
  index: number;
}

interface ReaderProps {
  pages: ReaderPage[];
  mangaId: string;
  chapterId: string;
  chapterTitle?: string;
  onPrevChapter?: () => void;
  onNextChapter?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export default function Reader({
  pages,
  mangaId,
  chapterId,
  chapterTitle,
  onPrevChapter,
  onNextChapter,
  hasPrev,
  hasNext,
}: ReaderProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [loadedPages, setLoadedPages] = useState<Set<number>>(new Set([0, 1, 2]));
  const [zoom, setZoom] = useState<'fit' | 'wide' | 'original'>('fit');
  const [showControls, setShowControls] = useState(true);
  const [failedPages, setFailedPages] = useState<Set<number>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { saveProgress } = useReadProgress();
  const controlsTimer = useRef<NodeJS.Timeout>();

  // Intersection observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const pageIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            setCurrentPage(pageIndex);
            // Preload next 3 pages
            setLoadedPages(prev => {
              const next = new Set(prev);
              for (let i = pageIndex; i < Math.min(pageIndex + 4, pages.length); i++) {
                next.add(i);
              }
              return next;
            });
            saveProgress(mangaId, chapterId, pageIndex);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '200px 0px',
      }
    );

    pageRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [pages.length, mangaId, chapterId, saveProgress]);

  // Auto-hide controls
  const handleMouseMove = useCallback(() => {
    setShowControls(true);
    clearTimeout(controlsTimer.current);
    controlsTimer.current = setTimeout(() => setShowControls(false), 3000);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(controlsTimer.current);
    };
  }, [handleMouseMove]);

  const widthClass = {
    fit: 'max-w-2xl',
    wide: 'max-w-4xl',
    original: 'max-w-none',
  }[zoom];

  const progress = pages.length > 0 ? Math.round(((currentPage + 1) / pages.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-black relative" ref={containerRef}>
      {/* Top Controls Bar */}
      <div
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          showControls ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
        )}
      >
        <div className="bg-void border-b-2 border-crimson px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a href="/library" className="btn-comic text-xs flex-shrink-0 font-heading">
              ← BACK
            </a>
            <p className="font-heading text-sm text-white truncate">
              {chapterTitle || `Chapter ${chapterId}`}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Zoom */}
            <div className="flex border border-smoke">
              {(['fit', 'wide', 'original'] as const).map(z => (
                <button
                  key={z}
                  onClick={() => setZoom(z)}
                  className={clsx(
                    'px-3 py-1 font-heading text-xs uppercase transition-colors',
                    zoom === z ? 'bg-crimson text-void' : 'text-ghost hover:text-white'
                  )}
                >
                  {z === 'fit' ? '⊡ FIT' : z === 'wide' ? '⊞ WIDE' : '⊟ 1:1'}
                </button>
              ))}
            </div>

            {/* Page indicator */}
            <div className="skew-container bg-smoke px-3 py-1 hidden sm:block">
              <span className="skew-content font-heading text-xs text-white">
                {currentPage + 1} / {pages.length}
              </span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-0.5 bg-smoke">
          <div
            className="h-full bg-crimson transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Page list - vertical strip */}
      <div className="flex flex-col items-center pt-12">
        {pages.map((page, index) => (
          <div
            key={page.index}
            ref={el => { pageRefs.current[index] = el; }}
            data-index={index}
            className={clsx('w-full flex justify-center', widthClass !== 'max-w-none' && 'px-0')}
          >
            <div className={clsx('relative w-full', widthClass)}>
              {loadedPages.has(index) ? (
                <img
                  src={`/api/proxy?url=${encodeURIComponent(page.url)}`}
                  alt={`Page ${index + 1}`}
                  className="w-full block select-none"
                  style={{ imageRendering: 'crisp-edges' }}
                  onError={() => setFailedPages(prev => new Set([...prev, index]))}
                  loading="lazy"
                />
              ) : (
                <PagePlaceholder index={index} />
              )}

              {failedPages.has(index) && (
                <div className="absolute inset-0 bg-ash flex flex-col items-center justify-center border border-smoke min-h-48">
                  <p className="font-display text-crimson text-2xl mb-2">⚠</p>
                  <p className="font-heading text-ghost text-xs">PAGE {index + 1} FAILED TO LOAD</p>
                  <button
                    onClick={() => {
                      setFailedPages(prev => {
                        const next = new Set(prev);
                        next.delete(index);
                        return next;
                      });
                      setLoadedPages(prev => new Set([...prev, index]));
                    }}
                    className="btn-comic text-xs mt-3 font-heading"
                  >
                    RETRY
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* End of chapter */}
        <div className="w-full max-w-2xl border-t-4 border-crimson py-12 text-center my-4 mx-auto">
          <div className="halftone absolute opacity-20" />
          <p className="font-display text-3xl mb-6 relative z-10">
            END OF CHAPTER
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            {hasPrev && (
              <button onClick={onPrevChapter} className="btn-comic font-heading">
                ← PREV CHAPTER
              </button>
            )}
            {hasNext && (
              <button onClick={onNextChapter} className="btn-comic-red font-heading">
                NEXT CHAPTER →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Floating page counter */}
      <div
        className={clsx(
          'fixed bottom-6 right-6 z-50 transition-all duration-300',
          showControls ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="bg-void border-2 border-crimson px-4 py-2 shadow-comic">
          <p className="font-display text-crimson text-xl leading-none">{currentPage + 1}</p>
          <p className="font-heading text-ghost text-xs">of {pages.length}</p>
        </div>
      </div>
    </div>
  );
}

function PagePlaceholder({ index }: { index: number }) {
  return (
    <div className="w-full bg-ash flex items-center justify-center" style={{ minHeight: '400px' }}>
      <div className="flex flex-col items-center gap-3">
        <div className="sharingan" />
        <p className="font-heading text-ghost text-xs tracking-widest">PAGE {index + 1}</p>
      </div>
    </div>
  );
}
