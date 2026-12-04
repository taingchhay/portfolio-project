import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-8xl text-rose italic soft">404</p>
      <h1 className="mt-4 font-display text-2xl">This page doesn&apos;t exist</h1>
      <p className="mt-2 text-muted">It may have moved, or the link is mistyped.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
      >
        Back to home
      </Link>
    </main>
  );
}
