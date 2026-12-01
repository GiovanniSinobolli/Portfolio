'use client';

import { useRouter } from 'next/navigation';
import Roulette, { RouletteItem } from '@/components/Roulette';

const items: RouletteItem[] = [
  { label: 'Projects', icon: '/icons/folder.png', href: '/projects' },
  { label: 'About Me', icon: '/icons/usericon.png', href: '/about' },
  { label: 'Resume', icon: '/icons/resume.png', href: '/resume' },
  { label: 'Education', icon: '/icons/diploma.png', href: '/education' },
  { label: 'Interests', icon: '/icons/love.png', href: '/interests' },
  { label: 'Socials', icon: '/icons/socials.png', href: '/socials' },
  { label: 'Contact', icon: '/icons/email.png', href: '/contact' },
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