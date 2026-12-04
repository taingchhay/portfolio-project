"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/profile";
import { HomeIcon, MailIcon, PhoneIcon, TicketIcon, UserIcon } from "./icons";
import ThemeToggle from "./ThemeToggle";

const tabIcons = { home: HomeIcon, about: UserIcon, work: PhoneIcon, journey: TicketIcon, contact: MailIcon };

export default function Header() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { href } of navLinks) {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop and tablet: a floating glass pill. */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pr-2 pl-5">
          <a href="#top" className="font-display text-lg italic soft">
            {profile.firstName}
            <span className="text-rose">.</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.slice(1).map(({ label, href }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href.slice(1) ? "true" : undefined}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink aria-[current]:bg-ink aria-[current]:text-paper"
              >
                {label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </header>

      {/* Phones: a bottom tab bar, the way an app would do it. */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <ul className="glass glass-solid mx-auto flex max-w-md justify-between rounded-[1.75rem] p-1.5">
          {navLinks.map(({ label, href, icon }) => {
            const Icon = tabIcons[icon];
            const current = active === href.slice(1);
            return (
              <li key={href} className="flex-1">
                <a
                  href={href}
                  aria-current={current ? "true" : undefined}
                  className={`flex flex-col items-center gap-0.5 rounded-[1.4rem] py-2 text-[11px] transition-colors ${
                    current ? "bg-ink text-paper" : "text-muted"
                  }`}
                >
                  <Icon className="size-5" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
