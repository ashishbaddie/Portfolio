'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '@/data/profile';

gsap.registerPlugin(useGSAP);
// Three.js loads only in the browser, after the page is interactive.
const Sculpture = dynamic(() => import('./Sculpture'), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hl', { yPercent: 100, duration: 1, stagger: 0.14, ease: 'power3.out' });
        gsap.from('.hf', { opacity: 0, y: 16, duration: 0.6, stagger: 0.1, delay: 0.5, ease: 'power2.out' });
      });
    },
    { scope: root },
  );
  return (
    <section id="top" ref={root} className="hero-grid relative overflow-hidden border-b border-line pb-[clamp(40px,5vw,72px)] pt-[clamp(20px,2.5vw,36px)]">
      <div aria-hidden className="sig pointer-events-none absolute right-[clamp(24px,5vw,88px)] top-[clamp(10px,1.5vw,24px)] aspect-square w-[min(46vw,560px)] max-md:-right-[20vw] max-md:w-[80vw] max-md:opacity-60">
        <div className="fb absolute inset-[20%] rotate-45 border border-cy bg-gradient-to-br from-bl/25 to-cy/5" />
        <Sculpture />
      </div>
      <div className="wrap relative">
        <p className="label hf">Ashish.Pal / Vol. 01 / Engineering in public</p>
        <h1 className="mt-3.5 text-[clamp(2.6rem,8vw,7rem)] font-bold" aria-label="I engineer software that holds up.">
          {['I engineer', 'software that', 'holds up.'].map((l) => (
            <span key={l} className="block overflow-hidden pb-[.04em]"><span className="hl block">{l}</span></span>
          ))}
        </h1>
        <p className="hf mt-6 font-display text-[clamp(1rem,1.7vw,1.4rem)] font-medium text-cy">{profile.headline}</p>
        <p className="hf mt-3 max-w-[56ch] text-ink/80">{profile.intro}</p>
        <div className="hf mt-7 flex flex-wrap gap-3">
          <Link className="btn btn-p" href="/#projects">View projects</Link>
          <a className="btn" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${profile.resume}`} target="_blank" rel="noopener noreferrer">Get resume</a>
        </div>
      </div>
    </section>
  );
}
