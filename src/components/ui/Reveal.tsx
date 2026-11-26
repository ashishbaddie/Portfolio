'use client';
import { useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = { children: ReactNode; stagger?: boolean; x?: number; y?: number; className?: string };

// Content is visible by default; it only animates when motion is allowed.
export default function Reveal({ children, stagger = false, x = 0, y = 28, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(stagger ? Array.from(el.children) : el, {
          opacity: 0, x, y, duration: 0.8, stagger: stagger ? 0.09 : 0, ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    },
    { scope: ref },
  );
  return <div ref={ref} className={className}>{children}</div>;
}
