'use client';

import { useRouter } from 'next/navigation';
import Roulette, { RouletteItem } from '@/components/Roulette';

const items: RouletteItem[] = [
  { label: 'Projects', icon: '🗂️', href: '/projects' },
  { label: 'About Me', icon: '👤', href: '/about' },
  { label: 'Resume', icon: '📄', href: '/resume' },
  { label: 'Education', icon: '🎓', href: '/education' },
  { label: 'Interests', icon: '🎮', href: '/interests' },
  { label: 'Socials', icon: '🌐', href: '/socials' },
  { label: 'Contact', icon: '✉️', href: '/contact' },
];

export default function Menu() {
  const router = useRouter();

  return (
    <Roulette
      items={items}
      onSelect={(item) => item.href && router.push(item.href)}
    />
  );
}