'use client';

import type { Media } from '@/lib/site';

export function ServiceVideo({ video }: { video: Media }) {
  return (
    <figure className="service-video">
      <video src={video.video} poster={video.image} controls playsInline preload="none" aria-label={video.title} />
      <figcaption>{video.title}</figcaption>
    </figure>
  );
}
