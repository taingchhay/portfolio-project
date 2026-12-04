import { research, volunteering } from "@/data/profile";
import { Lotus } from "./Art";

const tilts = ["md:rotate-[2deg]", "md:-rotate-[1.5deg]"];

export default function Beyond() {
  return (
    <section id="beyond" className="px-5 py-24 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <div className="reveal">
          <h2 className="font-display text-5xl leading-[1.05] soft md:text-6xl">
            Away from <em className="font-light">the keyboard</em>
          </h2>

          {/* Research, as a paper on the desk */}
          <article className="mt-12 rounded-sm border-t-4 border-rose bg-surface p-8 shadow-[0_30px_60px_-35px_rgb(60_20_50/0.45)]">
            <p className="text-xs tracking-[0.25em] text-muted uppercase">Research · {research.period}</p>
            <h3 className="mt-4 font-display text-2xl leading-snug">{research.title}</h3>
            <p className="mt-2 text-sm text-rose">{research.role}</p>
            <p className="mt-4 text-muted">{research.text}</p>
          </article>
        </div>

        {/* Volunteering, as postcards */}
        <ul className="space-y-8 md:pt-24">
          {volunteering.map(({ title, place, period, text }, index) => (
            <li
              key={title}
              className={`reveal glass relative grid gap-6 rounded-2xl p-7 sm:grid-cols-[1fr_auto] ${tilts[index % tilts.length]}`}
            >
              <div className="sm:border-r sm:border-line sm:pr-6">
                <p className="text-xs tracking-[0.25em] text-muted uppercase">{period}</p>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-3 font-display text-lg leading-snug italic soft text-muted">{text}</p>
              </div>
              <div className="flex items-start justify-between gap-6 sm:flex-col">
                <span className="grid size-16 place-items-center border-2 border-dotted border-rose/50 p-1 text-rose">
                  <Lotus className="w-full" />
                </span>
                <p className="text-sm text-muted sm:max-w-32">{place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
