import Reveal from '@/components/ui/Reveal';
import { skills } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <Reveal>
          <p className="label mb-3">Skills</p>
          <h2 className="h2">What I work with</h2>
        </Reveal>
        <Reveal stagger className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} className="bg-panel p-[22px]">
              <h3 className="label mb-3 !text-cy">{s.group}</h3>
              <p className="font-display text-[1.05rem] font-medium leading-[1.7]">{s.items.join(' · ')}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
