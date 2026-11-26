import Reveal from '@/components/ui/Reveal';
import { achievements, timeline } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <Reveal><p className="label mb-3">Timeline</p><h2 className="h2">Experience &amp; education</h2></Reveal>
        <ol className="relative max-w-[80ch] border-l border-line pl-7">
          {timeline.map((t) => (
            <li key={t.title} className="relative pb-9">
              <span aria-hidden className="absolute -left-[34px] top-1.5 h-[11px] w-[11px] border-2 border-cy bg-bg" />
              <Reveal x={-24} y={0}>
                <p className="label">{t.date}</p>
                <h3 className="my-1 text-[clamp(1.25rem,2.2vw,1.8rem)] font-bold leading-[1.1]">{t.title}</h3>
                <p className="label">{t.org}</p>
                {t.text && <p className="mt-2 text-ink/80">{t.text}</p>}
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal stagger className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a) => (
            <div key={a.title} className="bg-panel p-6">
              <p className="label">{a.kind}</p>
              <h3 className="my-2 text-xl font-bold leading-[1.15]">{a.title}</h3>
              {a.text && <p className="text-ink/80">{a.text}</p>}
              {a.href && <a className="btn mt-3" href={a.href} target="_blank" rel="noopener noreferrer">View certificate</a>}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
