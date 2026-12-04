type SectionProps = {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
};

export default function Section({ id, number, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <header className="reveal mb-12 flex items-baseline gap-4">
        <span className="text-sm font-medium tracking-widest text-accent">{number}</span>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{title}</h2>
        <span aria-hidden className="h-px flex-1 bg-line" />
      </header>
      {children}
    </section>
  );
}
