'use client';

import { useEffect, useState } from 'react';
import { animate, motion, useMotionValue, useTransform, MotionValue } from 'framer-motion';
import styles from './Roulette.module.css';

export type RouletteItem = { label: string; icon: string; href?: string };

type Props = {
  items: RouletteItem[];
  onSelect: (item: RouletteItem) => void;
  title?: string;
  onFocusChange?: (index: number) => void;
};

type OrbProps = {
  item: RouletteItem;
  i: number;
  n: number;
  rot: MotionValue<number>;
  rx: number;
  ry: number;
  active: boolean;
  onClick: () => void;
};

function Orb({ item, i, n, rot, rx, ry, active, onClick }: OrbProps) {
  const angle = (r: number) => ((i - r) * 2 * Math.PI) / n;
  const depth = (r: number) => (Math.cos(angle(r)) + 1) / 2;

  const x = useTransform(rot, (r) => Math.sin(angle(r)) * rx);
  const y = useTransform(rot, (r) => Math.cos(angle(r)) * ry);
  const scale = useTransform(rot, (r) => 0.5 + 0.5 * depth(r));
  const opacity = useTransform(rot, (r) => 0.3 + 0.7 * depth(r));
  const zIndex = useTransform(rot, (r) => Math.round(depth(r) * 100));

  return (
    <motion.button
      className={`${styles.orb} ${active ? styles.active : ''}`}
      style={{ x, y, scale, opacity, zIndex }}
      onClick={onClick}
      aria-label={item.label}
    >
            {item.icon.startsWith('/') ? (
        <img src={item.icon} alt="" className={styles.iconImg} />
      ) : (
        <span className={styles.icon}>{item.icon}</span>
      )}
    </motion.button>
  );
}

export default function Roulette({ items, onSelect, title, onFocusChange }: Props) {
  const n = items.length;
  const [step, setStep] = useState(0);
  const [rx, setRx] = useState(300);
  const rot = useMotionValue(0);
  const index = ((step % n) + n) % n;

  useEffect(() => {
    const update = () => setRx(Math.min(300, window.innerWidth * 0.36));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    const controls = animate(rot, step, { duration: 0.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [step, rot]);

  const move = (d: number) => setStep((s) => s + d);

  const goTo = (i: number) => {
    let d = i - index;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    setStep((s) => s + d);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'Enter') onSelect(items[index]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items, onSelect]);
    
  useEffect(() => {
    onFocusChange?.(index);
  }, [index, onFocusChange]);

  return (
    <motion.main
      className={styles.stage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {title && <h2 className={styles.title}>{title}</h2>}

            <div className={styles.row}>
        <button
          className={styles.arrow}
          style={{ transform: `translateY(${rx * 0.25}px)` }}
          onClick={() => move(-1)}
          aria-label="Previous"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 6 9 12 15 18" />
          </svg>
        </button>

        <div className={styles.ring}>
          {items.map((item, i) => (
            <Orb
              key={item.label}
              item={item}
              i={i}
              n={n}
              rot={rot}
              rx={rx}
              ry={rx * 0.25}
              active={i === index}
              onClick={() => (i === index ? onSelect(item) : goTo(i))}
            />
          ))}
        </div>

        <button
          className={styles.arrow}
          style={{ transform: `translateY(${rx * 0.25}px)` }}
          onClick={() => move(1)}
          aria-label="Next"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 6 15 12 9 18" />
          </svg>
        </button>
      </div>

      <p className={styles.label}>{items[index].label}</p>
      <p className={styles.hint}>← → to browse · Enter to select</p>
    </motion.main>
  );
}