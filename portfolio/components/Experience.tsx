import { timeline } from "@/data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" number="03" title="Experience & education">
      <ol className="relative space-y-10 border-l border-line pl-8">
        {timeline.map(({ kind, title, org, period, points }) => (
          <li key={title} className="reveal relative">
            <span
              aria-hidden
              className="absolute top-2 -left-[2.4rem] size-3 rounded-full border-2 border-accent bg-paper"
            />
            <p className="text-sm text-muted">
              <span className="font-medium text-accent">{kind}</span> · {period}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold md:text-2xl">{title}</h3>
            <p className="text-muted">{org}</p>
            {points.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
