import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "../_components/container";
import { SectionHeading } from "../_components/section-heading";
import { ArrowRightIcon, CheckIcon } from "../_components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Provelocity Logistics supports owner-operators and small fleets with a modern dispatch workflow.",
};

const values = [
  "Transparent communication",
  "Driver-first decision making",
  "Margin-conscious load selection",
  "Fast operational follow-through",
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title="We built this service for trucking businesses that want structure, speed, and better margin control."
              description="Dispatch support should be practical, calm, and easy to work with. Our focus is to give carriers a cleaner operating rhythm without adding unnecessary complexity."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="glass-panel rounded-3xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-400/10 text-emerald-300">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <p className="text-sm font-medium text-slate-100">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-7">
            <p className="font-display text-2xl font-semibold text-slate-50">
              A dispatch desk designed like a service business, not a distraction.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              We keep the process direct: understand the truck, find the right
              freight, negotiate clearly, and keep communication tight through
              delivery. That approach is what makes the experience feel premium
              instead of noisy.
            </p>
            <div className="mt-8 rounded-3xl border border-white/8 bg-slate-900/80 p-5">
              <p className="text-sm text-slate-400">Our mission</p>
              <p className="mt-2 text-base leading-7 text-slate-200">
                Help owner-operators and small fleets keep trucks moving with
                better organized freight, fewer empty miles, and a stronger
                day-to-day dispatch experience.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Talk to us
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
