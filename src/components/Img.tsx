/* eslint-disable @next/next/no-img-element -- static pre-sized WebP files with our own srcset */
import dims from "@/data/images.json";

const table = dims as unknown as Record<string, [number, number]>;

type Props = {
  name: string;
  alt: string;
  /** Width of the image box on desktop (≥1024px), e.g. "50vw". */
  w?: string;
  /** Height of the box on desktop. With object-fit: cover a tall box draws the photo wider than the box. */
  h?: string;
  /** Width of the box below 1024px. */
  m?: string;
  /** Height of the box below 1024px, when it is taller than the photo's own ratio. */
  mh?: string;
  /** Full sizes override. */
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

/**
 * Responsive <img> for the local WebP set: name.webp (≤1600px) + name-800.webp (≤800px).
 * `sizes` is derived from the box and the photo's ratio so the browser picks a file that is
 * sharp after object-fit: cover crops it, and never downloads more than the box needs.
 */
export function Img({ name, alt, w = "100vw", h, m = "100vw", mh, sizes, priority, className = "cover", position }: Props) {
  const [iw, ih] = table[name] ?? [1600, 1067];
  const a = (iw / ih).toFixed(3);
  const k = Math.min(1, 800 / Math.max(iw, ih));
  const sw = Math.round(iw * k);
  const desk = h ? `max(${w}, calc(${h} * ${a}))` : w;
  const mob = mh ? `max(${m}, calc(${mh} * ${a}))` : m;
  const finalSizes = sizes ?? `(min-width: 1024px) ${desk}, ${mob}`;
  const srcSet = k < 1 ? `/img/${name}-800.webp ${sw}w, /img/${name}.webp ${iw}w` : undefined;
  return (
    <img
      src={`/img/${name}.webp`}
      srcSet={srcSet}
      sizes={srcSet ? finalSizes : undefined}
      width={iw}
      height={ih}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
