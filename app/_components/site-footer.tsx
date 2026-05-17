import Link from "next/link";
import { Container } from "./container";
import { navLinks } from "../_data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/80">
      <Container className="py-12 sm:py-14 lg:py-16">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr]">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              Provelocity Logistics
            </p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:mt-4">
              Dispatching support for owner-operators and small fleets that want
              a cleaner, faster, more profitable freight workflow.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact/"
                className="inline-flex w-full items-center justify-center rounded-full bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-400 sm:w-auto"
              >
                Start a dispatch review
              </Link>
              <a
                href="mailto:provelocitylogistics@gmail.com"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-red-300/30 hover:bg-white/10 sm:w-auto"
              >
                provelocitylogistics@gmail.com
              </a>
            </div>
          </div>

          <div>
            <p className="font-display text-base font-semibold text-slate-50 sm:text-lg">
              Quick links
            </p>
            <ul className="mt-4 grid gap-3 text-sm text-slate-300">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-red-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-base font-semibold text-slate-50 sm:text-lg">
              Coverage
            </p>
            <ul className="mt-4 grid gap-3 text-sm text-slate-300">
              <li>Owner-operators</li>
              <li>Small fleets</li>
              <li>New authorities</li>
              <li>USA freight lanes</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/8 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Provelocity Logistics. All rights reserved.</p>
          <p>Built for static deployment and fast mobile browsing.</p>
        </div>
      </Container>
    </footer>
  );
}
