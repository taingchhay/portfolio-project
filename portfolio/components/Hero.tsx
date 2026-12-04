import Image from "next/image";
import { profile } from "@/data/profile";
import { ArrowIcon, PinIcon } from "./icons";

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div aria-hidden className="blueprint absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
            <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
            {profile.status}
          </p>

          <p className="rise mt-8 text-lg text-accent" style={delay(0.1)}>
            <span lang="km">សួស្តី</span> · Hello, I&apos;m
          </p>
          <h1 className="rise mt-2 font-display text-5xl leading-[1.05] font-semibold md:text-7xl" style={delay(0.2)}>
            {profile.name}
          </h1>
          <p className="rise mt-6 font-display text-2xl text-ink/90 md:text-3xl" style={delay(0.3)}>
            {profile.headline}
          </p>
          <p className="rise mt-5 max-w-xl text-muted" style={delay(0.4)}>
            {profile.intro}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-4" style={delay(0.5)}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              Get in touch <ArrowIcon className="size-4" />
            </a>
            <a
              href="#projects"
              className="rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:bg-accent-soft"
            >
              See my work
            </a>
          </div>

          <dl className="rise mt-9 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted" style={delay(0.6)}>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Location</dt>
              <PinIcon className="size-4" />
              <dd>{profile.location}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="font-medium text-accent">Now building</dt>
              <dd>{profile.now}</dd>
            </div>
          </dl>
        </div>

        <div className="rise relative mx-auto w-full max-w-xs md:max-w-none" style={delay(0.3)}>
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-2xl border border-accent" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-surface">
            <Image
              src="/profile.png"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover object-[50%_15%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
