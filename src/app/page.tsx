'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './page.module.css';

export default function Intro() {
  const router = useRouter();
  const [phase, setPhase] = useState(0); // 0 = photo, 1 = + welcome, 2 = fade out

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2200);
    const t2 = setTimeout(() => setPhase(2), 5200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <main className={styles.page}>
      <AnimatePresence onExitComplete={() => router.push('/menu')}>
        {phase < 2 && (
          <motion.div
            key="intro"
            className={styles.intro}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          >
            <img src="/sample.png" alt="Giovanni Sinobolli" className={styles.photo} />
            <motion.h1
              className={styles.welcome}
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 1.5 }}
            >
              Welcome...
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <button className={styles.skip} onClick={() => setPhase(2)}>
        Skip
      </button>
    </main>
  );
}