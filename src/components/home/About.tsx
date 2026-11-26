import Reveal from '@/components/ui/Reveal';
import { profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <Reveal>
          <p className="label mb-3">About</p>
          <h2 className="h2 max-w-[15ch]">Practical software, built and tested.</h2>
        </Reveal>
        <Reveal stagger className="grid max-w-[1000px] gap-[clamp(20px,4vw,64px)] md:grid-cols-2">
          {profile.about.map((p) => <p key={p} className="max-w-[60ch] text-ink/80">{p}</p>)}
        </Reveal>
        <Reveal stagger className="mt-10 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="bg-panel p-5">
              <strong className="mb-1.5 block font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-li">{f.value}</strong>
              <span className="label">{f.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
