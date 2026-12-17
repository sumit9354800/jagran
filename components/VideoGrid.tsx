'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEOS } from '@/lib/site';
import { MediaViewer } from './MediaViewer';

export function VideoGrid() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="video-grid">
        {VIDEOS.map((v, i) => (
          <li key={v.id}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Play video: ${v.title}, ${v.length}`}>
              <span className="video-pic">
                <Image src={v.image} alt="" fill sizes="(max-width: 900px) 45vw, 290px" />
                <span className="play"><Play size={22} fill="currentColor" aria-hidden="true" /></span>
              </span>
              <span className="video-title">{v.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <MediaViewer items={VIDEOS} index={index} onChange={setIndex} />
    </>
  );
}
