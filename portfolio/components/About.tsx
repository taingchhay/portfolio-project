import { profile } from "@/data/profile";
import Section from "./Section";

const chipList = (items: readonly string[]) => (
  <ul className="mt-3 flex flex-wrap gap-2.5">
    {items.map((item) => (
      <li key={item} className="rounded-full border border-line px-4 py-1.5 text-sm">
        {item}
      </li>
    ))}
  </ul>
);

export default function About() {
  return (
    <Section id="about" number="01" title="About">
      <figure className="reveal mb-16 border-l-4 border-accent pl-6 md:pl-10">
        <figcaption className="text-sm font-medium tracking-widest text-muted uppercase">My vision</figcaption>
        <blockquote className="mt-3 max-w-3xl font-display text-2xl leading-snug md:text-4xl">
          {profile.vision}
        </blockquote>
      </figure>

      <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <div className="reveal space-y-5 text-lg text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="reveal space-y-8">
          <ul className="space-y-5">
            {profile.values.map(({ title, text }) => (
              <li key={title} className="border-l-2 border-accent pl-5">
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="text-sm font-medium tracking-widest text-muted uppercase">Strengths</h3>
            {chipList(profile.strengths)}
          </div>

          <div>
            <h3 className="text-sm font-medium tracking-widest text-muted uppercase">Languages</h3>
            {chipList(profile.languages.map(({ name, level }) => `${name} · ${level}`))}
          </div>
        </div>
      </div>
    </Section>
  );
}
