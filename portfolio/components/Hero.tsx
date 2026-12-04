import { profile } from "@/data/profile";
import { Lotus, Scribble } from "./Art";
import { ArrowIcon, PinIcon } from "./icons";
import LockScreen from "./LockScreen";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="top" className="relative px-5 pt-28 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="rise flex items-center gap-2 text-sm text-muted">
            <PinIcon className="size-4" /> {profile.location}
          </p>

          <p className="rise mt-10 text-lg text-rose" style={delay(0.1)}>
            <span lang="km" className="font-medium">
              សួស្តី
            </span>
            , I&apos;m
          </p>

          <h1 className="rise relative mt-1 font-display leading-[0.9] tracking-tight" style={delay(0.2)}>
            <span className="block text-[clamp(4.5rem,15vw,10rem)] font-light italic soft">{profile.firstName}</span>
            <span className="relative inline-block text-[clamp(1.6rem,4.5vw,2.75rem)] font-normal">
              {profile.name.split(" ")[1]}, {profile.role.toLowerCase()}
              <Scribble className="absolute top-full left-0 mt-1 w-full text-rose/70" />
            </span>
            <Lotus
              className="absolute -top-8 right-[8%] hidden w-24 text-rose/60 md:block"
              style={delay(0.6)}
            />
          </h1>

          <p className="rise mt-10 max-w-lg text-lg text-muted" style={delay(0.35)}>
            {profile.headline} Flutter on the front, Node.js and PostgreSQL behind it, and a lot of care for the
            moments users never notice.
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={delay(0.5)}>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              See my work
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="glass rounded-full px-6 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              Email me
            </a>
          </div>
        </div>

        <div className="rise relative" style={delay(0.3)}>
          {/* A glass plate leaning behind the phone gives it a surface to sit on. */}
          <div aria-hidden className="glass absolute top-[12%] left-1/2 h-[76%] w-[min(22rem,90vw)] -translate-x-1/2 rotate-[-6deg] rounded-[2.5rem]" />
          <div className="relative rotate-[3deg] transition-transform duration-700 hover:rotate-0">
            <LockScreen />
          </div>
        </div>
      </div>
    </section>
  );
}
