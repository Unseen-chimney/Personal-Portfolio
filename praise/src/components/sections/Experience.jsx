import Section from "./Section";
import { experience } from "../../data/content";

export default function Experience() {
  return (
    <Section id="experience" index="02." title="Experience">
      <div className="reveal">
        <h3 className="text-lg font-semibold text-white">
          {experience.company}
          <span className="font-normal text-slate-400"> · {experience.location}</span>
        </h3>

        <ol className="mt-8 space-y-12 border-l border-border pl-6 sm:pl-8">
          {experience.roles.map((role) => (
            <li key={role.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="font-medium text-white">{role.title}</h4>
                <p className="font-mono text-xs text-slate-400">{role.dates}</p>
              </div>
              <ul className="mt-4 space-y-3">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 leading-relaxed text-slate-300">
                    <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
