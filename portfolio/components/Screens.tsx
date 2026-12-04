/* Illustrated app screens for each project. Fixed colors: these are pictures of apps, so they don't follow the site theme. */

function Phone({ children, tint }: { children: React.ReactNode; tint: string }) {
  return (
    <div className="mx-auto w-[min(16rem,70vw)] rounded-[2.6rem] bg-[#1c1220] p-2 shadow-[0_40px_80px_-30px_rgb(60_20_50/0.55)]">
      <div className={`relative aspect-[9/19] overflow-hidden rounded-[2.1rem] text-[#2b1b2e] ${tint}`}>
        <div aria-hidden className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1c1220]" />
        <div className="flex h-full flex-col px-4 pt-11 pb-4">{children}</div>
      </div>
    </div>
  );
}

function CarScreen() {
  return (
    <Phone tint="bg-[#f6f1ec]">
      <p className="text-[10px] tracking-widest uppercase opacity-50">Car-Shop</p>
      <p className="font-display text-xl">Find your next car</p>

      <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
        <div className="grid h-24 place-items-center rounded-xl bg-gradient-to-br from-[#f2d5cf] to-[#d9cdf0]">
          <svg viewBox="0 0 120 50" className="w-28" aria-hidden>
            <path d="M8 36c0-6 4-9 10-10l14-10c4-3 8-4 14-4h22c6 0 10 2 14 6l8 8c10 1 20 3 20 10v4H8z" fill="#2b1b2e" />
            <path d="M38 18h14v9H30zM57 18h14l8 9H57z" fill="#e9dff5" />
            <circle cx="30" cy="40" r="7" fill="#2b1b2e" stroke="#f6f1ec" strokeWidth="3" />
            <circle cx="92" cy="40" r="7" fill="#2b1b2e" stroke="#f6f1ec" strokeWidth="3" />
          </svg>
        </div>
        <p className="mt-2 text-sm font-semibold">Compact hatchback</p>
        <p className="text-[11px] opacity-60">Automatic · 5 seats</p>
        <div className="mt-2 rounded-full bg-[#2b1b2e] py-2 text-center text-[11px] font-medium text-white">Reserve this car</div>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-[#e5f2e3] p-3 text-[11px]">
        <span className="grid size-5 place-items-center rounded-full bg-[#3f8a4b] text-white">✓</span>
        Reserved. Nobody else can book it now.
      </div>
      <div className="mt-auto flex justify-around text-[10px] opacity-50">
        <span>Browse</span>
        <span>Saved</span>
        <span>Profile</span>
      </div>
    </Phone>
  );
}

function DasTernScreen() {
  return (
    <Phone tint="bg-gradient-to-b from-[#e7f0e5] to-[#f6f1ec]">
      <p className="text-[10px] tracking-widest uppercase opacity-50">DasTern</p>
      <p className="font-display text-xl">Good morning</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="col-span-2 h-20 rounded-2xl bg-[#2b1b2e] p-3">
          <div className="h-2 w-16 rounded-full bg-white/60" />
          <div className="mt-2 h-2 w-28 rounded-full bg-white/30" />
        </div>
        <div className="h-20 rounded-2xl bg-[#f6d9cf]" />
        <div className="h-20 rounded-2xl bg-[#ddd2f2]" />
      </div>
      <ul className="mt-4 space-y-2">
        {[70, 52, 84].map((width) => (
          <li key={width} className="flex items-center gap-3 rounded-xl bg-white p-2.5">
            <span className="size-6 rounded-lg bg-[#b9d0b3]" />
            <span className="h-2 rounded-full bg-[#2b1b2e]/20" style={{ width: `${width}%` }} />
          </li>
        ))}
      </ul>
    </Phone>
  );
}

function ShopScreen({ host }: { host: string }) {
  const flowers = ["#e8899f", "#f3b27a", "#b49be0", "#f4d06f"];
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-[#fffaf5] text-[#2b1b2e] shadow-[0_40px_80px_-30px_rgb(60_20_50/0.5)]">
      <div className="flex items-center gap-2 border-b border-[#eadfd6] px-3 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-2.5 rounded-full bg-[#f0a39b]" />
          <i className="size-2.5 rounded-full bg-[#f3d08a]" />
          <i className="size-2.5 rounded-full bg-[#a9d1a0]" />
        </span>
        <span className="flex-1 truncate rounded-full bg-[#f3ece6] px-3 py-1 text-center text-[11px] opacity-70">{host}</span>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="font-display text-lg italic">Flowershop</p>
          <span className="rounded-full bg-[#2b1b2e] px-2.5 py-1 text-[10px] text-white">Cart · 2</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {flowers.map((color) => (
            <div key={color} className="rounded-xl bg-[#f3ece6] p-2">
              <svg viewBox="0 0 40 40" className="mx-auto w-full" aria-hidden>
                {[0, 72, 144, 216, 288].map((angle) => (
                  <ellipse key={angle} cx="20" cy="11" rx="6" ry="9" fill={color} transform={`rotate(${angle} 20 20)`} />
                ))}
                <circle cx="20" cy="20" r="4.5" fill="#2b1b2e" />
              </svg>
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#2b1b2e]/20" />
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
          <span className="rounded-lg bg-[#f6dde3] px-2 py-1.5">Orders</span>
          <span className="rounded-lg bg-[#e5f2e3] px-2 py-1.5">Shipping</span>
          <span className="rounded-lg bg-[#ece5f7] px-2 py-1.5">Admin</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectScreen({ screen, link }: { screen: "car" | "dastern" | "shop"; link: string | null }) {
  if (screen === "car") return <CarScreen />;
  if (screen === "dastern") return <DasTernScreen />;
  return <ShopScreen host={link ? new URL(link).host : "flowershop"} />;
}
