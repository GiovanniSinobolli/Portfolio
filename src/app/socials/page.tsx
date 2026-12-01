'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Roulette, { RouletteItem } from '@/components/Roulette';
import { BackButton, PageMessage } from '@/components/PageUi';
import type { Social } from '@/types/content';

export default function SocialsPage() {
  const router = useRouter();
  const [socials, setSocials] = useState<Social[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/content?c=socials')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then(setSocials)
      .catch(() => setError(true));
  }, []);

  const items = useMemo<RouletteItem[]>(
    () => (socials ? socials.map((s) => ({ label: s.label, icon: s.icon })) : []),
    [socials]
  );

  const onSelect = (item: RouletteItem) => {
    const i = items.indexOf(item);
    if (!socials || i < 0) return;
    const url = socials[i].url;
    if (url.startsWith('mailto:')) window.location.href = url;
    else window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (error) return <PageMessage>Could not load socials.</PageMessage>;
  if (!socials) return <PageMessage>Loading...</PageMessage>;

  return (
    <>
      <BackButton onBack={() => router.push('/menu')} />
      <Roulette key="socials" title="Socials" items={items} onSelect={onSelect} />
    </>
  );
}