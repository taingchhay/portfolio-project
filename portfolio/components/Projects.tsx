import { projects } from "@/data/profile";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" number="04" title="Selected projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map(({ title, context, role, period, stack, points, featured }) => (
          <article
            key={title}
            className={`reveal flex flex-col rounded-2xl border p-7 ${
              featured ? "border-accent bg-surface md:col-span-2" : "border-line bg-surface"
            }`}
          >
            <p className="text-sm text-muted">
              {context} · {period}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold md:text-3xl">{title}</h3>
            <p className="text-accent">{role}</p>

            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2 pt-2">
              {stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
