import Section from "./Section";
import { skills } from "../../data/content";

export default function Skills() {
  return (
    <Section id="skills" index="04." title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.group} className="reveal rounded-xl border border-border bg-surface p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-border px-2.5 py-1 text-sm text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
