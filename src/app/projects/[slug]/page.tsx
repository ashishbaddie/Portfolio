import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  return p ? { title: p.title, description: p.tagline } : {};
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <p className="label mb-2">{n}</p>
      <h2 className="mb-6 text-[clamp(1.6rem,3vw,2.4rem)] font-bold">{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap py-[clamp(32px,6vw,80px)]">
      <Link href="/#projects" className="label hover:text-li">← All projects</Link>
      <p className="label mt-8">{p.kicker}</p>
      <h1 className="mb-4 mt-3 max-w-[18ch] text-[clamp(2.2rem,6vw,5rem)] font-bold">{p.title}</h1>
      <p className="max-w-[60ch] text-[1.1rem] text-ink/80">{p.tagline}</p>
      <p className="label mt-4">{p.stack.join(' · ')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {p.links.live && <a className="btn btn-p" href={p.links.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
        <a className="btn" href={p.links.repo} target="_blank" rel="noopener noreferrer">Source code</a>
      </div>
      <div className="my-12 grid gap-[clamp(12px,2vw,24px)] md:grid-cols-2">
        {p.shots.map((s) => (
          <figure key={s.src}>
            <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${s.src}`} alt={s.alt} width={s.w} height={s.h} sizes="(min-width:768px) 50vw, 100vw" className="h-auto w-full border border-line" priority />
            <figcaption className="label mt-2">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
      <Block n="01" title="Problem"><p className="max-w-[62ch] text-ink/80">{p.study.problem}</p></Block>
      <Block n="02" title="Architecture">
        <ol className="grid md:grid-cols-4">
          {p.study.architecture.map((a, i) => (
            <li key={a.label} className="border-t-2 border-bl py-5 pr-4">
              <h3 className="label mb-1.5 !text-cy">{String(i + 1).padStart(2, '0')} {a.label}</h3>
              <p className="text-ink/80">{a.text}</p>
            </li>
          ))}
        </ol>
      </Block>
      <Block n="03" title="Engineering decisions">
        <ul className="list-disc space-y-2 pl-5 text-ink/80">{p.study.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
      </Block>
      <Block n="04" title="Evidence">
        {p.metrics && (
          <div className="mb-6 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
            {p.metrics.map((m) => (
              <div key={m.label} className="bg-panel p-5">
                <strong className="mb-1.5 block font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-li">{m.value}</strong>
                <span className="label">{m.label}</span>
              </div>
            ))}
          </div>
        )}
        <ul className="list-disc space-y-2 pl-5 text-ink/80">{p.study.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
      </Block>
      {p.study.limitations.length > 0 && (
        <Block n="05" title="Limitations">
          <ul className="list-disc space-y-2 border-l-2 border-li pl-8 text-mute">{p.study.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
        </Block>
      )}
      <div className="border-t border-line pt-8">
        <p className="label mb-2">Next project</p>
        <Link href={`/projects/${next.slug}`} className="font-display text-2xl font-bold hover:text-cy">{next.title} →</Link>
      </div>
    </article>
  );
}
