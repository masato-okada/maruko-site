import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: 'div' | 'section' | 'li' | 'article' | 'span';
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function Reveal({ children, className, delay = 0, y = 32, once = true, as = 'div' }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: easeOut }}
    >
      {children}
    </Tag>
  );
}

/** Stagger container + item variants, for lists of cards */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
};

/** Split text into animated characters (used for hero headline) */
export function SplitText({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ display: 'inline-block', whiteSpace: ch === ' ' ? 'pre' : undefined }}
          initial={{ opacity: 0, y: '0.6em', rotateX: -60 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: delay + i * 0.035, ease: easeOut }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}
