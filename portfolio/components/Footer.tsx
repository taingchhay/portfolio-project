import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="px-5 pb-32 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-3 border-t border-line pt-8 text-sm text-muted">
        <p>
          <span className="font-display text-base italic soft text-ink">{profile.name}</span> · © {new Date().getFullYear()}
        </p>
        <p>Designed and built by me in Phnom Penh, with Next.js and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
