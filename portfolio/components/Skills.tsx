import { skills } from "@/data/profile";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" number="02" title="Technical skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map(({ group, items }) => (
          <div key={group} className="reveal grid gap-3 py-6 md:grid-cols-[200px_1fr] md:items-center">
            <dt className="font-display text-xl font-semibold">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2.5">
                {items.map((item) => (
                  <li key={item} className="rounded-full bg-accent-soft px-4 py-1.5 text-sm font-medium text-accent">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
