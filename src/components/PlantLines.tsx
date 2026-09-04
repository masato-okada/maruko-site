import { motion, type Variants } from 'framer-motion';
import './PlantLines.css';

type Props = { className?: string; accent?: string };

/**
 * Abstract P&ID-style plant schematic: columns, vessels, piping with valves.
 * Lines draw themselves in, and a dashed "flow" layer travels along the pipes.
 */
export default function PlantLines({ className, accent = '#4fd1ff' }: Props) {
  const pipes = [
    'M20 300 H160 V180 H300',
    'M300 180 H420 V260 H560',
    'M560 260 H700 V120 H900',
    'M160 300 V420 H380 V340 H560',
    'M700 260 V420 H840 V340 H980',
    'M420 260 V60 H620 V120',
    'M900 120 V60 H1100',
    'M980 340 H1150 V220 H1240',
  ];
  const valves = [
    [230, 180],
    [490, 260],
    [780, 120],
    [270, 420],
    [770, 420],
    [1060, 340],
  ];
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.6, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
        opacity: { duration: 0.3, delay: 0.2 + i * 0.12 },
      },
    }),
  };

  return (
    <svg className={`plant-lines ${className ?? ''}`} viewBox="0 0 1260 480" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pl-grad" x1="0" x2="1">
          <stop offset="0" stopColor={accent} stopOpacity="0.2" />
          <stop offset="1" stopColor={accent} stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* vessels */}
      <motion.rect
        x="60"
        y="120"
        width="70"
        height="180"
        rx="35"
        stroke={accent}
        strokeWidth="1.5"
        variants={draw}
        custom={0}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      />
      <motion.rect
        x="610"
        y="20"
        width="44"
        height="240"
        rx="22"
        stroke={accent}
        strokeWidth="1.5"
        variants={draw}
        custom={1}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      />
      <motion.rect
        x="1140"
        y="200"
        width="110"
        height="60"
        rx="30"
        stroke={accent}
        strokeWidth="1.5"
        variants={draw}
        custom={2}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      />
      {/* column trays */}
      {[60, 100, 140, 180, 220].map((y, i) => (
        <motion.line
          key={y}
          x1="612"
          x2="652"
          y1={y}
          y2={y}
          stroke={accent}
          strokeWidth="1"
          strokeOpacity="0.6"
          variants={draw}
          custom={2 + i * 0.3}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        />
      ))}

      {/* piping */}
      {pipes.map((d, i) => (
        <g key={d}>
          <motion.path
            d={d}
            stroke="url(#pl-grad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            variants={draw}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          />
          <path
            className="plant-lines__flow"
            d={d}
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            style={{ animationDelay: `${i * -0.7}s` }}
          />
        </g>
      ))}

      {/* valves */}
      {valves.map(([x, y], i) => (
        <motion.g
          key={`${x}-${y}`}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${x}px ${y}px` }}
        >
          <path d={`M${x - 12} ${y - 8} L${x + 12} ${y + 8} M${x - 12} ${y + 8} L${x + 12} ${y - 8}`} stroke={accent} strokeWidth="1.5" />
          <line x1={x} y1={y} x2={x} y2={y - 16} stroke={accent} strokeWidth="1.5" />
          <circle cx={x} cy={y - 20} r="4" stroke={accent} strokeWidth="1.5" />
        </motion.g>
      ))}

      {/* sensors */}
      {[
        [340, 180],
        [640, 260],
        [1000, 60],
        [500, 340],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`} className="plant-lines__sensor" style={{ animationDelay: `${i * 0.6}s` }}>
          <circle cx={x} cy={y} r="5" fill={accent} />
          <circle cx={x} cy={y} r="12" stroke={accent} strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}
