'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BackButton, PageMessage } from '@/components/PageUi';
import type { About } from '@/types/content';
import styles from './about.module.css';

export default function AboutPage() {
  const router = useRouter();
  const [about, setAbout] = useState<About | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/content?c=about')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((data: About[]) => {
        if (data.length === 0) throw new Error('Empty');
        setAbout(data[0]);
      })
      .catch(() => setError(true));
  }, []);

  if (error) return <PageMessage>Could not load this page.</PageMessage>;
  if (!about) return <PageMessage>Loading...</PageMessage>;

  return (
    <>
      <BackButton onBack={() => router.push('/menu')} />

      <motion.main
        className={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <article className={styles.sheet}>
          <header className={styles.hero}>
            <img className={styles.photo} src={about.photo} alt={about.name} />
            <div>
              <h1>{about.name}</h1>
              <p className={styles.headline}>{about.headline}</p>
            </div>
          </header>

          <section>
            <h2>About Me</h2>
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section>
            <h2>Quick Facts</h2>
            <dl className={styles.facts}>
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </motion.main>
    </>
  );
}