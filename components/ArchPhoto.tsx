import Image from 'next/image';

/** A mandir-arch frame with a double gold outline. */
const ARCH = 'M0 1V.36C0 .21 .15 .175 .29 .125C.4 .085 .47 .05 .5 0C.53 .05 .6 .085 .71 .125C.85 .175 1 .21 1 .36V1Z';

export function ArchPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="arch-frame">
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="mandir-arch" clipPathUnits="objectBoundingBox">
            <path d={ARCH} />
          </clipPath>
        </defs>
        <path d={ARCH} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="arch-photo">
        <Image src={src} alt={alt} fill priority sizes="(max-width: 900px) 80vw, 440px" />
      </div>
    </div>
  );
}
