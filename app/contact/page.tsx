import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "../_components/container";
import { SectionHeading } from "../_components/section-heading";
import {
  ArrowRightIcon,
  CheckIcon,
  HeadsetIcon,
  ShieldIcon,
} from "../_components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Provelocity Logistics to discuss dispatch support for your truck or fleet.",
};

const contactCards = [
  {
    title: "Phone",
    value: "+1 (917) 818-3939",
    href: "tel:+19178183939",
    icon: HeadsetIcon,
  },
  {
    title: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/15512460317",
    icon: ShieldIcon,
  },
  {
    title: "Email",
    value: "provelocitylogistics@gmail.com",
    href: "mailto:provelocitylogistics@gmail.com",
    icon: ShieldIcon,
  },
  {
    title: "Coverage",
    value: "USA nationwide",
    href: "/services/",
    icon: CheckIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Start with a dispatch review and we'll map the right support for your operation."
              description="Share your equipment type, lanes, and goals. We'll keep the process straightforward and help you understand whether the fit makes sense."
            />

            <div className="mt-8 grid gap-4">
              {contactCards.map((card) => {
                const Icon = card.icon;

                const cardContent = (
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red-300/10 text-red-300">
                      <Icon />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-400">{card.title}</p>
                      <p className="mt-1 break-words font-display text-base font-semibold text-slate-50 sm:text-lg">
                        {card.value}
                      </p>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 self-start text-slate-400 transition group-hover:text-red-300 sm:self-center" />
                  </div>
                );

                return (
                  <div
                    key={card.title}
                    className="glass-panel group rounded-[1.5rem] p-5 transition hover:-translate-y-0.5 hover:border-red-300/20 sm:rounded-[1.75rem] sm:p-6"
                  >
                    {card.href.startsWith("/") ? (
                      <Link href={card.href} className="block">
                        {cardContent}
                      </Link>
                    ) : card.href.startsWith("http") ? (
                      <a href={card.href} target="_blank" rel="noreferrer" className="block">
                        {cardContent}
                      </a>
                    ) : (
                      <a href={card.href} className="block">
                        {cardContent}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7">
            <p className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
              What to include when you reach out
            </p>
            <ul className="mt-5 grid gap-4 text-sm text-slate-300 sm:mt-6">
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                Equipment type and trailer style
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                Home base and preferred lanes
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                Current authority status
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                The weekly revenue goals you want to hit
              </li>
            </ul>

            <div className="mt-6 rounded-3xl border border-white/8 bg-slate-900/80 p-4 sm:mt-8 sm:p-5">
              <p className="text-sm text-slate-400">Response style</p>
              <p className="mt-2 text-sm leading-7 text-slate-200">
                We keep communication direct and operational. No pressure, no
                fluff, just a clear discussion about how the dispatch workflow
                would look for your truck or fleet.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:provelocitylogistics@gmail.com"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-400 sm:w-auto"
              >
                Email dispatch
                <ArrowRightIcon />
              </a>
              <a
                href="https://wa.me/15512460317"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-red-300/30 hover:bg-white/10 sm:w-auto"
              >
                Open WhatsApp
              </a>
              <a
                href="tel:+15512460317"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-red-300/30 hover:bg-white/10 sm:w-auto"
              >
                Call now
              </a>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
