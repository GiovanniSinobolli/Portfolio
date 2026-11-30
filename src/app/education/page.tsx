'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BackButton, PageMessage } from '@/components/pageUi';
import type { EducationItem } from '@/types/content';
import styles from './education.module.css';

const CATEGORIES = [
  'Degrees & Diplomas',
  'Certificates',
  'Academic Awards',
  'Transcripts',
  'Letters of Recommendation',
];

const line = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' | ');

export default function EducationPage() {
  const router = useRouter();
  const [items, setItems] = useState<EducationItem[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/content?c=education')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setItems)
      .catch(() => setError(true));
  }, []);

  if (error) return <PageMessage>Could not load education.</PageMessage>;
  if (!items) return <PageMessage>Loading...</PageMessage>;

  const groups = CATEGORIES.map((category) => ({
    category,
    items: items.filter((i) => i.category === category),
  })).filter((g) => g.items.length > 0);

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
          <h1>Education &amp; Acknowledgements</h1>

          {groups.map((g) => (
            <section key={g.category}>
              <h2>{g.category}</h2>
              {g.items.map((item) => (
                <div key={item.slug} className={styles.entry}>
                  <h3>{item.title}</h3>
                  <p className={styles.meta}>{line(item.institution, item.period, item.note)}</p>
                  {item.file && (
                    <div className={styles.actions}>
                      <a href={item.file} target="_blank" rel="noopener noreferrer">
                        View
                      </a>
                      <a href={item.file} download>
                        Download
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </section>
          ))}
        </article>
      </motion.main>
    </>
  );
}