'use client';

import { useEffect, type ReactNode } from 'react';
import styles from './PageUi.module.css';

export function BackButton({ onBack }: { onBack: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  return (
    <button className={styles.back} onClick={onBack}>
      ← Back
    </button>
  );
}

export function PageMessage({ children }: { children: ReactNode }) {
  return <main className={styles.message}>{children}</main>;
}