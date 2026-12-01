'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Roulette, { RouletteItem } from '@/components/Roulette';
import { BackButton, PageMessage } from '@/components/PageUi';
import type { Interest } from '@/types/content';
import styles from './interests.module.css';

export default function InterestsPage() {
  const router = useRouter();
  const [interests, setInterests] = useState<Interest[] | null>(null);
  const [error, setError] = useState(false);
  const [active, setActive] = useState<Interest | null>(null);

  useEffect(() => {
    fetch('/api/content?c=interests')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setInterests)
      .catch(() => setError(true));
  }, []);

  const items = useMemo<RouletteItem[]>(
    () => (interests ? interests.map((i) => ({ label: i.label, icon: i.icon })) : []),
    [interests]
  );

  const onSelect = (item: RouletteItem) => {
    if (active || !interests) return;
    const i = items.indexOf(item);
    if (i >= 0) setActive(interests[i]);
  };

  if (error) return <PageMessage>Could not load interests.</PageMessage>;
  if (!interests) return <PageMessage>Loading...</PageMessage>;

  return (
    <>
      <BackButton onBack={() => (active ? setActive(null) : router.push('/menu'))} />

      <Roulette key="interests" title="Interests" items={items} onSelect={onSelect} />

      {active && (
        <div className={styles.overlay} onClick={() => setActive(null)}>
          <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
            <button className={styles.close} onClick={() => setActive(null)} aria-label="Close">
              ✕
            </button>
            <h2>{active.label}</h2>
            <p>{active.description}</p>
          </div>
        </div>
      )}
    </>
  );
}