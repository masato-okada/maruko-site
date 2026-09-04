import { motion } from 'framer-motion';
import PlantLines from './PlantLines';

type Props = {
  title: string;
  en: string;
  lead?: string;
};

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function PageHero({ title, en, lead }: Props) {
  return (
    <section className="page-hero">
      <div className="grid-bg" />
      <PlantLines className="page-hero__lines" />
      <div className="container page-hero__inner">
        <motion.p
          className="page-hero__sub"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
        >
          {en}
        </motion.p>
        <motion.h1
          className="page-hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            className="page-hero__lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 0.35 }}
          >
            {lead}
          </motion.p>
        )}
      </div>
    </section>
  );
}
