'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PHOTOS } from '@/lib/site';
import { MediaViewer } from './MediaViewer';

export function PhotoWall() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="wall">
        {PHOTOS.map((p, i) => (
          <li key={p.id} className={`wall-${p.id}`}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Open photo: ${p.title}`}>
              <Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 400px" />
            </button>
          </li>
        ))}
      </ul>
      <MediaViewer items={PHOTOS} index={index} onChange={setIndex} />
    </>
  );
}
