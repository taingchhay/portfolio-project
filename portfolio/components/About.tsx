import Image from "next/image";
import { profile } from "@/data/profile";

export default function About() {
  const [first, ...rest] = profile.about;

  return (
    <section id="about" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-24">
          {/* Polaroid, taped to the page */}
          <figure className="reveal relative mx-auto w-64 rotate-[-4deg] self-start md:w-full">
            <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rotate-[3deg] bg-rose-soft/80 backdrop-blur-sm" />
            <div className="relative bg-surface p-3 pb-14 shadow-[0_30px_60px_-30px_rgb(60_20_50/0.45)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f3ece6]">
                <Image
                  src="/profile.png"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(min-width: 768px) 320px, 256px"
                  className="object-cover object-[50%_22%] mix-blend-multiply"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-4 text-center font-display text-lg italic soft text-muted">
                Phnom Penh, 2026
              </figcaption>
            </div>
          </figure>

          {/* The letter */}
          <div className="reveal max-w-2xl">
            <p className="text-sm tracking-[0.25em] text-rose uppercase">A little about me</p>
            <p className="mt-6 font-display text-3xl leading-snug soft md:text-[2.6rem]">
              {profile.vision}
            </p>

            <div className="mt-10 space-y-5 text-lg text-muted">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-rose first-letter:italic">
                {first}
              </p>
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-8 font-display text-3xl italic soft text-rose">Sophal</p>
          </div>
        </div>

        {/* What I hold myself to */}
        <ol className="mt-24 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-3">
          {profile.values.map(({ title, text }, index) => (
            <li key={title} className="reveal bg-paper p-8 md:p-10">
              <span className="font-display text-5xl font-light italic soft text-rose/50">{index + 1}</span>
              <h3 className="mt-4 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <dl className="reveal mt-10 grid gap-6 text-sm md:grid-cols-[auto_1fr_auto_auto] md:items-baseline md:gap-x-6">
          <dt className="tracking-[0.2em] text-muted uppercase">Strengths</dt>
          <dd>{profile.strengths.join(" · ")}</dd>
          <dt className="tracking-[0.2em] text-muted uppercase">Languages</dt>
          <dd>{profile.languages.map(({ name, level }) => `${name} (${level.toLowerCase()})`).join(", ")}</dd>
        </dl>
      </div>
    </section>
  );
}
