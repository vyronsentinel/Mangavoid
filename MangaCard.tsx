'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useBookmarks } from '@/hooks/useLocalStorage';
import clsx from 'clsx';

export interface MangaItem {
  id: string;
  title: string;
  cover?: string;
  source?: string;
  chapter?: string;
  badge?: string;
  url?: string;
  sourceId?: string;
}

interface MangaCardProps {
  manga: MangaItem;
  className?: string;
}

export default function MangaCard({ manga, className }: MangaCardProps) {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(manga.id);

  const coverSrc = manga.cover && !imgError
    ? `/api/proxy?url=${encodeURIComponent(manga.cover)}${manga.source ? `&referer=${encodeURIComponent(manga.source)}` : ''}`
    : null;

  const href = manga.sourceId
    ? `/sources/${manga.sourceId}/manga/${encodeURIComponent(manga.id)}`
    : `/library`;

  return (
    <div
      className={clsx('group relative cursor-pointer', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={href} className="block">
        {/* Card container with comic offset */}
        <div
          className={clsx(
            'relative border-2 border-white overflow-hidden transition-all duration-200',
            hovered ? '-translate-x-1 -translate-y-1' : 'translate-x-0 translate-y-0'
          )}
          style={{
            boxShadow: hovered ? '6px 6px 0 #ff003c' : '4px 4px 0 #000000',
          }}
        >
          {/* Cover image */}
          <div className="aspect-[2/3] relative overflow-hidden bg-ash">
            {coverSrc ? (
              <img
                src={coverSrc}
                alt={manga.title}
                className={clsx(
                  'w-full h-full object-cover transition-all duration-500',
                  hovered ? 'grayscale-0 scale-105' : 'grayscale'
                )}
                onError={() => setImgError(true)}
                loading="lazy"
              />
            ) : (
              <PlaceholderCover title={manga.title} />
            )}

            {/* Glitch effect on hover */}
            {hovered && (
              <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-20"
                style={{
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #ff003c 2px, #ff003c 4px)',
                  animation: 'glitch 0.2s steps(2) 1',
                }}
              />
            )}

            {/* Badge */}
            {manga.badge && (
              <div className="absolute top-2 left-0 bg-crimson px-2 py-0.5">
                <span className="font-heading text-void text-xs font-bold tracking-wider skew-content">
                  {manga.badge}
                </span>
              </div>
            )}

            {/* Chapter tag */}
            {manga.chapter && (
              <div className="absolute bottom-0 left-0 right-0 bg-void bg-opacity-90 px-2 py-1 border-t border-crimson">
                <p className="font-heading text-crimson text-xs font-semibold tracking-wider truncate">
                  {manga.chapter}
                </p>
              </div>
            )}

            {/* Hover overlay */}
            <div className={clsx(
              'absolute inset-0 bg-crimson transition-opacity duration-200',
              hovered ? 'opacity-10' : 'opacity-0'
            )} />
          </div>

          {/* Title */}
          <div className="bg-ash px-2 py-2 border-t-2 border-smoke">
            <p className={clsx(
              'font-heading font-semibold text-xs leading-tight transition-colors duration-200 line-clamp-2 uppercase tracking-wide',
              hovered ? 'text-crimson' : 'text-white'
            )}>
              {manga.title}
            </p>
            {manga.source && (
              <p className="font-body text-ghost text-xs mt-0.5 truncate">{manga.source}</p>
            )}
          </div>
        </div>
      </Link>

      {/* Bookmark button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleBookmark(manga);
        }}
        className={clsx(
          'absolute top-1 right-1 z-10 w-7 h-7 flex items-center justify-center text-xs border transition-all duration-150',
          bookmarked
            ? 'bg-crimson border-crimson text-void'
            : 'bg-void bg-opacity-80 border-white text-white opacity-0 group-hover:opacity-100'
        )}
        title={bookmarked ? 'Remove bookmark' : 'Bookmark'}
      >
        {bookmarked ? '★' : '☆'}
      </button>
    </div>
  );
}

function PlaceholderCover({ title }: { title: string }) {
  const initials = title
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('');

  return (
    <div className="w-full h-full bg-ash flex flex-col items-center justify-center border border-smoke relative overflow-hidden">
      <div className="halftone absolute inset-0 opacity-50" />
      <span className="relative z-10 font-display text-4xl text-crimson">{initials}</span>
      <span className="relative z-10 font-heading text-ghost text-xs mt-2 text-center px-2 line-clamp-3 uppercase">
        {title}
      </span>
    </div>
  );
}
