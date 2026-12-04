import { research, volunteering } from "@/data/profile";
import Section from "./Section";

export default function Beyond() {
  return (
    <Section id="beyond" number="05" title="Beyond the code">
      <div className="grid gap-10 md:grid-cols-2">
        <article className="reveal">
          <h3 className="text-sm font-medium tracking-widest text-muted uppercase">Research</h3>
          <p className="mt-1 text-sm text-muted">{research.period}</p>
          <h4 className="mt-3 font-display text-xl font-semibold">{research.title}</h4>
          <p className="mt-1 text-accent">{research.role}</p>
          <p className="mt-3 text-muted">{research.text}</p>
        </article>

        <div className="reveal">
          <h3 className="text-sm font-medium tracking-widest text-muted uppercase">Volunteering</h3>
          <ul className="mt-3 space-y-7">
            {volunteering.map(({ title, place, period, text }) => (
              <li key={title}>
                <p className="text-sm text-muted">{period}</p>
                <h4 className="font-display text-xl font-semibold">{title}</h4>
                <p className="text-accent">{place}</p>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
