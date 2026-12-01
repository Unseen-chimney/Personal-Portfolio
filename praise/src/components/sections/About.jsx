import Section from "./Section";
import { about } from "../../data/content";

export default function About() {
  const { education } = about;
  return (
    <Section id="about" index="01." title="About">
      <div className="grid gap-8 md:grid-cols-5">
        <p className="reveal text-lg leading-relaxed text-slate-300 md:col-span-3">{about.summary}</p>

        <div className="reveal rounded-xl border border-border bg-surface p-6 md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Education</p>
          <h3 className="mt-3 font-semibold text-white">{education.credential}</h3>
          <p className="mt-1 text-slate-300">
            {education.school} · {education.location}
          </p>
          <p className="mt-3 font-mono text-xs text-slate-400">
            {education.dates} · {education.gpa}
          </p>
          <h4 className="mt-5 text-sm font-medium text-slate-200">Relevant courses</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {education.courses.map((course) => (
              <li key={course} className="rounded-md border border-border px-2 py-1 text-xs text-slate-300">
                {course}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
