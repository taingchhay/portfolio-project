const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

/* Painted watercolor washes fixed behind the whole page; the glass surfaces blur whatever sits under them. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="drift absolute -top-[12%] -left-[18%] size-[70vmax] rounded-full bg-peach/70 blur-[90px]" />
      <div
        className="drift absolute top-[18%] -right-[22%] size-[62vmax] rounded-full bg-lilac/60 blur-[100px]"
        style={delay(-6)}
      />
      <div
        className="drift absolute -bottom-[25%] left-[10%] size-[55vmax] rounded-full bg-sage/50 blur-[110px]"
        style={delay(-11)}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}

/* A single-line lotus, drawn stroke by stroke on load. Cambodia's flower, used as a signature mark. */
export function Lotus({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 120 90"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`draw ${className ?? ""}`}
      style={style}
    >
      <path pathLength={1} d="M60 72C52 56 51 34 60 14c9 20 8 42 0 58z" />
      <path pathLength={1} d="M58 72C44 64 33 48 34 28c14 8 24 26 24 44z" />
      <path pathLength={1} d="M62 72c14-8 25-24 24-44-14 8-24 26-24 44z" />
      <path pathLength={1} d="M55 73C38 72 22 62 14 46c17-2 32 10 41 27z" />
      <path pathLength={1} d="M65 73c17-1 33-11 41-27-17-2-32 10-41 27z" />
      <path pathLength={1} d="M18 80c14-5 28-7 42-7s28 2 42 7" />
    </svg>
  );
}

/* Hand-drawn underline, used once per headline at most. */
export function Scribble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 18" fill="none" aria-hidden className={`draw ${className ?? ""}`} style={delay(1.1)}>
      <path
        pathLength={1}
        d="M3 12c40-7 92-9 150-6 22 1 42 3 64 1M30 15c36-3 80-4 120-2"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </svg>
  );
}
