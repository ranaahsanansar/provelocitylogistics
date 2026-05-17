"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRightIcon } from "./icons";
import { Container } from "./container";
import { navLinks } from "../_data/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-slate-950/75 backdrop-blur-xl">
      <Container className="py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex min-w-0 items-center gap-2.5 transition-transform duration-300 hover:-translate-y-0.5 sm:gap-3"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-lg shadow-amber-500/10 sm:h-12 sm:w-12">
              <Image
                src="/logo.png"
                alt="Provelocity Logistics logo"
                fill
                priority
                sizes="(max-width: 640px) 44px, 48px"
                className="object-contain p-1"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-semibold tracking-tight text-slate-50 sm:text-lg">
                Provelocity Logistics
              </p>
              <p className="text-[0.65rem] uppercase tracking-[0.22em] text-slate-400 sm:text-xs sm:tracking-[0.3em]">
                Dispatching Services USA
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActivePath(pathname, link.href)
                    ? "text-amber-300"
                    : "text-slate-300 hover:text-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-amber-300/40 hover:bg-white/10"
            >
              Free dispatch review
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href="tel:+15512460317"
              className="inline-flex items-center rounded-full bg-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Call now
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
                  open ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 rounded-full bg-current transition ${
                  open ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {open ? (
          <div className="mt-4 rounded-3xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl shadow-slate-950/30 lg:hidden">
            <nav className="grid gap-2" aria-label="Mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActivePath(pathname, link.href)
                      ? "bg-amber-300/10 text-amber-300"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
                <Link
                  href="/contact/"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100"
                >
                  Free dispatch review
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href="tel:+15512460317"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-amber-300 px-4 py-3 text-sm font-semibold text-slate-950"
                >
                  Call +1 (551) 246-0317
                </a>
              </div>
            </nav>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
