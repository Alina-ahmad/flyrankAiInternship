"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b-2.5 border-ink" style={{ borderBottomWidth: 2.5 }}>
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-20">
        <Link
          href="/"
          className="font-display text-2xl"
          onClick={() => setOpen(false)}
        >
          Alina Ahmad <span className="text-pink">;</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-2">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-sm px-4 py-2 rounded-full border-2 border-ink transition-colors focus-visible:outline-2 focus-visible:outline-pink focus-visible:outline-offset-2 ${
                  active ? "bg-ink text-canvas" : "hover:bg-yellow"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="sm:hidden font-mono text-xs uppercase tracking-widest border-2 border-ink rounded-full px-3 py-1.5"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="sm:hidden border-t-2 border-ink px-6 py-4 flex flex-col gap-3">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-display text-sm px-4 py-2 rounded-full border-2 border-ink w-fit ${
                pathname === link.href ? "bg-ink text-canvas" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
