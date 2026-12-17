'use client';

import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Media } from '@/lib/site';

interface Props {
  items: Media[];
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Full-screen viewer shared by the videos and the photos. */
export function MediaViewer({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const item = index === null ? null : items[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
    document.documentElement.style.overflow = index !== null ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [index]);

  const step = useCallback(
    (by: number) => {
      if (index !== null) onChange((index + by + items.length) % items.length);
    },
    [index, items.length, onChange]
  );

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={item?.title}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
      onKeyDown={(e) => {
        // Let the video use the arrow keys for seeking when it has focus.
        if ((e.target as HTMLElement).tagName === 'VIDEO') return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      {item && (
        <div
          className="viewer-body"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const moved = e.changedTouches[0].clientX - (touchX.current ?? e.changedTouches[0].clientX);
            // Swipes that start low on a video are for its own seek bar.
            const box = e.currentTarget.getBoundingClientRect();
            const onControls = item.video && e.changedTouches[0].clientY > box.bottom - 150;
            if (Math.abs(moved) > 60 && !onControls) step(moved < 0 ? 1 : -1);
          }}
        >
          {item.video ? (
            <video key={item.id} src={item.video} poster={item.image} controls autoPlay playsInline />
          ) : (
            // The original file is wanted here, not a resized copy.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.id} src={item.image} alt={item.alt} />
          )}
          <div className="viewer-bar">
            <button type="button" onClick={() => step(-1)} aria-label="Previous"><ChevronLeft /></button>
            <p>{item.title}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next"><ChevronRight /></button>
            <button type="button" onClick={() => onChange(null)} aria-label="Close"><X /></button>
          </div>
        </div>
      )}
    </dialog>
  );
}
