import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { profile } from '@/data/profile';

const rows = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}`, ext: false },
  { label: 'GitHub', text: 'ashishbaddie', href: profile.links.github, ext: true },
  { label: 'LinkedIn', text: 'ashish-kumar-pal', href: profile.links.linkedin, ext: true },
  { label: 'LeetCode', text: 'Ashish_KPal', href: profile.links.leetcode, ext: true },
];

export default function Contact() {
  return (
    <section id="contact" className="sec !border-b-0">
      <div className="wrap">
        <Reveal><p className="label mb-3">Contact</p><h2 className="text-[clamp(2.4rem,8vw,7rem)] font-bold">Let’s work together.</h2></Reveal>
        <Reveal y={40} className="mt-9">
          <article aria-label="Profile card" className="grid border border-line bg-panel transition duration-300 focus-within:border-cy hover:-translate-y-0.5 hover:border-cy hover:shadow-[0_30px_80px_-30px_rgba(71,123,255,.5)] md:grid-cols-[5fr_7fr]">
            <div className="relative min-h-[380px] overflow-hidden border-b border-line md:min-h-[480px] md:border-b-0 md:border-r">
              <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/ashish-portrait.jpg`} alt={`Portrait of ${profile.name}`} fill sizes="(min-width:768px) 40vw, 100vw" className="object-contain object-center grayscale-[.3] contrast-[1.05]" />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,13,20,.85)),linear-gradient(120deg,rgba(71,123,255,.22),transparent_60%)]" />
              <span aria-hidden className="absolute left-3.5 top-3.5 h-7 w-7 border-l-2 border-t-2 border-cy" />
              <span aria-hidden className="absolute bottom-3.5 right-3.5 h-7 w-7 border-b-2 border-r-2 border-cy" />
            </div>
            <div className="flex flex-col justify-between gap-5 p-[clamp(24px,4vw,56px)]">
              <div>
                <p className="label">Engineering Journal / Profile 001</p>
                <h3 className="mt-3.5 text-[clamp(2.2rem,5vw,4.2rem)] font-bold">{profile.name}</h3>
              </div>
              <div>
                <p className="font-display font-medium text-cy">{profile.role}</p>
                <p className="mt-1 text-ink/80">{profile.education}</p>
              </div>
              <div className="grid gap-2">
                {rows.map((r) => (
                  <a key={r.label} href={r.href} {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex min-h-12 items-center justify-between gap-3 break-all border border-line px-4 py-3 font-display font-medium transition hover:translate-x-1 hover:border-li hover:text-li">
                    <span className="label">{r.label}</span>{r.text}
                  </a>
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
