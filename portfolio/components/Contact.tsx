"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Lotus } from "./Art";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GithubIcon } from "./icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the address stays visible to copy by hand.
    }
  };

  return (
    <section id="contact" className="px-5 py-24 md:py-36">
      <div className="reveal glass relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center md:px-16 md:py-24">
        <Lotus className="mx-auto w-20 text-rose" />
        <h2 className="mx-auto mt-8 max-w-3xl font-display text-[clamp(2.4rem,7vw,5rem)] leading-[1.02] soft">
          Let&apos;s make something people <em className="font-light">keep</em> on their home screen.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
          {profile.status}. Email is the best way to reach me.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex max-w-full items-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium break-all text-paper transition-transform hover:-translate-y-0.5 sm:px-7 sm:text-base"
          >
            {profile.email}
            <ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-5 py-4 text-sm transition-colors hover:border-rose"
          >
            {copied ? <CheckIcon className="size-4 text-rose" /> : <CopyIcon className="size-4" />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-muted underline-offset-4 transition-colors hover:text-rose hover:underline"
        >
          <GithubIcon className="size-5" /> github.com/taingchhay
        </a>
      </div>
    </section>
  );
}
