'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

const items = [
  { label: 'About', id: 'about' }, { label: 'Skills', id: 'skills' }, { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' }, { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const home = usePathname() === '/';
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!home) return;
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [home]);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="wrap flex h-14 items-center justify-between">
        <Link href="/" className="font-display font-bold tracking-wide text-cy">{profile.brand}</Link>
        <nav aria-label="Primary" className="flex gap-3 overflow-x-auto sm:gap-6">
          {items.map((i) => (
            <Link key={i.id} href={`/#${i.id}`} className={`label whitespace-nowrap hover:text-li ${active === i.id ? '!text-li' : ''}`}>{i.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
