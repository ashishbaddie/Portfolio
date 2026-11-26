import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { projects } from '@/data/projects';

export default function FeaturedWork() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <Reveal><p className="label mb-3">Projects</p><h2 className="h2">Selected work</h2></Reveal>
        <div className="space-y-24">
          {projects.map((p) => (
            <article key={p.slug} id={p.slug} className="border-t border-line pt-10">
              <Reveal className="mb-5 flex flex-wrap justify-between gap-2">
                <span className="label">{p.kicker}</span>
                <span className="label">{p.stack.join(' · ')}</span>
              </Reveal>
              <Reveal>
                <h3 className="mb-4 text-[clamp(1.8rem,3.6vw,3rem)] font-bold"><Link href={`/projects/${p.slug}`} className="hover:text-cy">{p.title}</Link></h3>
                <p className="mb-9 max-w-[60ch] text-[1.1rem] text-ink/80">{p.tagline}</p>
              </Reveal>
              <Reveal stagger className="grid gap-[clamp(12px,2vw,24px)] md:grid-cols-2">
                {p.shots.map((s) => (
                  <figure key={s.src}>
                    <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${s.src}`} alt={s.alt} width={s.w} height={s.h} sizes="(min-width:768px) 50vw, 100vw" className="h-auto w-full border border-line" />
                    <figcaption className="label mt-2">{s.caption}</figcaption>
                  </figure>
                ))}
              </Reveal>
              {p.pipeline && (
                <Reveal stagger className="mt-8 grid md:grid-cols-4">
                  {p.pipeline.map((s) => (
                    <div key={s.step} className="border-t-2 border-bl py-5 pr-4">
                      <h4 className="label mb-1.5 !text-cy">{s.step}</h4>
                      <p className="font-display text-[1.05rem] font-medium leading-snug">{s.text}</p>
                    </div>
                  ))}
                </Reveal>
              )}
              <Reveal stagger className="my-8 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
                {p.notes.map((n) => (
                  <div key={n.label} className="border-b border-line py-5 pr-5">
                    <h4 className="label mb-2 !text-li">{n.label}</h4>
                    <p className="text-ink/80">{n.text}</p>
                  </div>
                ))}
              </Reveal>
              {p.metrics && (
                <Reveal stagger className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="bg-panel p-5">
                      <strong className="mb-1.5 block font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-li">{m.value}</strong>
                      <span className="label">{m.label}</span>
                    </div>
                  ))}
                </Reveal>
              )}
              {p.caveat && <p className="mt-5 max-w-[78ch] border-l-2 border-li pl-3.5 text-[.92rem] text-mute">{p.caveat}</p>}
              <Reveal className="mt-7 flex flex-wrap gap-3">
                <Link className="btn btn-p" href={`/projects/${p.slug}`}>Case study</Link>
                {p.links.live && <a className="btn" href={p.links.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
                <a className="btn" href={p.links.repo} target="_blank" rel="noopener noreferrer">Source code</a>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
