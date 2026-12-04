import { photos, type Photo as PhotoData } from '../data/content';

type Props = {
  name: keyof typeof photos;
  sizes: string;
  eager?: boolean;
  className?: string;
  ratio?: string;
  position?: string;
};

function src(p: PhotoData, w: number) {
  return `/img/photo-${p.id}-${w}.webp`;
}

export default function Photo({ name, sizes, eager, className, ratio, position }: Props) {
  const p = photos[name];
  const srcSet = p.sizes.map((w) => `${src(p, w)} ${w}w`).join(', ');
  return (
    <figure className={`photo ${className ?? ''}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img
        src={src(p, p.sizes[p.sizes.length - 1])}
        srcSet={srcSet}
        sizes={sizes}
        width={p.w}
        height={p.h}
        alt={p.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
        data-source="stand-in"
      />
    </figure>
  );
}
