import { useEffect, useRef } from 'react';
import './WordHighlight.css';

type Props = {
  /** Text split into segments; a segment wrapped in [] takes the accent. */
  text: string;
  className?: string;
};

/**
 * A statement set at half ink; each segment turns to full ink as the line it sits on crosses the
 * middle of the screen, and back on the way up. Scroll-bound, no timers.
 */
export default function WordHighlight({ text, className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  const parts = text.split(/(\[[^\]]+\]|\s+|、|。)/).filter((s) => s.length > 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('span[data-w]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      spans.forEach((s) => s.classList.add('is-on'));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.58;
      const first = el.getBoundingClientRect();
      const span = first.height || 1;
      for (const s of spans) {
        const r = s.getBoundingClientRect();
        // progress of this span's own line through the trigger band
        const t = (mid - r.top) / Math.max(40, span * 0.35);
        s.classList.toggle('is-on', t > 0.5);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <p ref={ref} className={`words ${className ?? ''}`}>
      {parts.map((p, i) => {
        if (/^\s+$/.test(p)) return ' ';
        const accent = p.startsWith('[');
        const clean = accent ? p.slice(1, -1) : p;
        return (
          <span key={i} data-w className={accent ? 'words__accent' : undefined}>
            {clean}
          </span>
        );
      })}
    </p>
  );
}
