import { skills } from "@/data/profile";

// Each folder gets its own icon wash, like app icons from the same studio.
const washes = [
  "from-[#f7c6b4] to-[#e6889f]",
  "from-[#d9ccf5] to-[#9a83d6]",
  "from-[#cfe3c8] to-[#7fae86]",
  "from-[#fbe2a8] to-[#eaa46b]",
  "from-[#cde0f2] to-[#7c9fd0]",
  "from-[#ecd9d0] to-[#b08f86]",
];

const monogram = (name: string) =>
  name
    .replace(/[^A-Za-z+ ]/g, "")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2) || name.slice(0, 2);

export default function Skills() {
  return (
    <section id="skills" className="px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <header className="reveal mx-auto max-w-2xl text-center">
          <p className="text-sm tracking-[0.25em] text-rose uppercase">My home screen</p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] soft md:text-6xl">
            The tools I <em className="font-light">reach for</em>
          </h2>
        </header>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ group, items }, index) => (
            <li key={group} className="reveal glass rounded-[2rem] p-6">
              <h3 className="text-sm font-medium text-muted">{group}</h3>
              <ul className="mt-5 grid grid-cols-4 gap-x-3 gap-y-5">
                {items.map((item) => (
                  <li key={item} className="flex flex-col items-center gap-1.5 text-center">
                    <span
                      aria-hidden
                      className={`grid aspect-square w-full max-w-14 place-items-center rounded-[28%] bg-gradient-to-br font-display text-lg text-[#2b1b2e] shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_8px_16px_-8px_rgb(60_20_50/0.4)] ${washes[index % washes.length]}`}
                    >
                      {item === "C++" ? "C++" : monogram(item)}
                    </span>
                    <span className="text-[11px] leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
