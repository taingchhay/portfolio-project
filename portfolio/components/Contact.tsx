import { profile } from "@/data/profile";
import { ArrowIcon, GithubIcon, MailIcon } from "./icons";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" number="06" title="Contact">
      <div className="reveal">
        <p className="max-w-2xl font-display text-3xl leading-tight md:text-5xl">
          Looking for an intern who sweats the details? Let&apos;s talk.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-medium text-paper transition-opacity hover:opacity-85"
        >
          <MailIcon /> {profile.email} <ArrowIcon className="size-4" />
        </a>

        <div className="mt-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <GithubIcon className="size-5" /> github.com/taingchhay
          </a>
        </div>
      </div>
    </Section>
  );
}
