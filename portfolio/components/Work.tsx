import { projects } from "@/data/profile";
import { ArrowUpRightIcon } from "./icons";
import { ProjectScreen } from "./Screens";

export default function Work() {
  return (
    <section id="work" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <header className="reveal max-w-3xl">
          <p className="text-sm tracking-[0.25em] text-rose uppercase">Selected work</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] soft md:text-7xl">
            Things I&apos;ve <em className="font-light">built</em>, screen by screen.
          </h2>
        </header>

        <ol className="mt-20 space-y-28 md:space-y-40">
          {projects.map(({ title, context, role, period, stack, points, screen, link }, index) => (
            <li
              key={title}
              className={`grid items-center gap-12 md:grid-cols-2 md:gap-20 ${index % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="reveal relative">
                <div aria-hidden className="glass absolute inset-x-[6%] inset-y-[10%] -z-10 rounded-[3rem]" />
                <ProjectScreen screen={screen} link={link || null} />
              </div>

              <article className="reveal">
                <p className="font-display text-7xl font-light italic soft text-rose/40 md:text-8xl">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {context} · {period}
                </p>
                <h3 className="mt-2 font-display text-4xl md:text-5xl">{title}</h3>
                <p className="mt-1 text-rose">{role}</p>

                <ul className="mt-6 space-y-3 text-lg text-muted">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden className="mt-3 h-px w-5 shrink-0 bg-rose" />
                      {point}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-sm text-muted">{stack.join("  /  ")}</p>

                {screen === "shop" &&
                  (link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-8 inline-flex items-center gap-2 rounded-full bg-rose px-6 py-3.5 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
                    >
                      Visit the live shop
                      <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <p className="mt-8 inline-block rounded-full border border-dashed border-line px-5 py-3 text-sm text-muted">
                      Live link coming soon
                    </p>
                  ))}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
