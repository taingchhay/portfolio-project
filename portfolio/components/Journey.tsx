import { timeline } from "@/data/profile";

export default function Journey() {
  const [work, ...education] = timeline;

  return (
    <section id="journey" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <header className="reveal grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="font-display text-5xl leading-[1.05] soft md:text-7xl">
            The <em className="font-light">road</em> so far
          </h2>
          <p className="max-w-md text-lg text-muted md:justify-self-end">
            My first real team was on a cinema app, so this part of the story comes on a ticket.
          </p>
        </header>

        {/* The internship, as an admit-one ticket for CINEMATE. */}
        <article
          className="reveal ticket-y mt-16 grid overflow-hidden rounded-[2rem] bg-ink text-paper md:ticket-x md:grid-cols-[1fr_15rem]"
          style={{ "--tear": "calc(100% - 9rem)", "--tear-x": "calc(100% - 15rem)" } as React.CSSProperties}
        >
          <div className="p-8 md:p-12">
            <p className="text-xs tracking-[0.3em] uppercase opacity-60">
              {work.kind} · {work.period}
            </p>
            <h3 className="mt-4 font-display text-4xl leading-tight soft md:text-5xl">{work.title}</h3>
            <p className="mt-2 text-rose-soft">{work.org}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {work.points.map((point) => (
                <li key={point} className="border-t border-paper/20 pt-4 text-sm leading-relaxed opacity-85">
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex h-36 flex-row items-center justify-between gap-6 border-t-2 border-dashed border-paper/25 px-8 md:h-auto md:flex-col md:items-start md:border-t-0 md:border-l-2 md:py-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">Admit one</p>
              <p className="mt-1 font-display text-3xl italic soft">CINEMATE</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
              <dt className="opacity-60">Row</dt>
              <dd>Flutter</dd>
              <dt className="opacity-60">Seat</dt>
              <dd>Dart</dd>
              <dt className="opacity-60">Screen</dt>
              <dd>REST</dd>
            </dl>
            {/* Barcode */}
            <div aria-hidden className="hidden h-12 w-full md:block" style={{ background: "repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px)", opacity: 0.55 }} />
          </div>
        </article>

        {/* Education, as two smaller stubs */}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {education.map(({ kind, title, org, period }) => (
            <li
              key={title}
              className="reveal ticket-y glass flex flex-col justify-between gap-6 rounded-[1.75rem] p-8"
              style={{ "--tear": "4.5rem" } as React.CSSProperties}
            >
              <p className="flex justify-between border-b border-dashed border-line gap-4 pb-6 text-xs tracking-[0.15em] whitespace-nowrap text-muted uppercase">
                <span>{kind}</span>
                <span>{period}</span>
              </p>
              <div>
                <h3 className="font-display text-2xl leading-snug">{title}</h3>
                <p className="mt-1 text-muted">{org}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
