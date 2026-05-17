import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "../_components/container";
import { SectionHeading } from "../_components/section-heading";
import { ArrowRightIcon, CheckIcon } from "../_components/icons";
import { services, stats } from "../_data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore freight dispatching, load booking, broker communication, and support services for trucking businesses.",
};

export default function ServicesPage() {
  return (
    <div className="py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Everything you need from a dispatch partner, without the overhead of an in-house team."
          description="Our service stack is designed around the daily realities of trucking operations: speed, communication, and margin discipline."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:mt-10 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-[1.5rem] p-4 sm:rounded-3xl sm:p-5">
              <p className="font-display text-2xl font-semibold text-slate-50 sm:text-3xl">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6">
              <h2 className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300">{service.description}</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-emerald-300">
                <CheckIcon className="h-4 w-4" />
                Included in the standard dispatch workflow
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7">
            <SectionHeading
              eyebrow="What you get"
              title="A fast, organized operational desk"
              description="Great dispatch should feel invisible in the best way: your truck keeps moving, your calls are answered, and your loads are chosen with purpose."
            />
            <ul className="mt-6 grid gap-4 text-sm text-slate-300 sm:mt-8">
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 text-emerald-300" />
                Freight booking across practical USA lanes
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 text-emerald-300" />
                Broker communication and pickup coordination
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 text-emerald-300" />
                Negotiation support for stronger rate outcomes
              </li>
              <li className="flex gap-3">
                <CheckIcon className="mt-0.5 h-5 w-5 text-emerald-300" />
                Clean follow-through from booking to delivery
              </li>
            </ul>
          </div>

          <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-7">
            <p className="font-display text-xl font-semibold text-slate-50 sm:text-2xl">
              Need a dispatch partner that matches your equipment?
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              We focus on equipment-aligned freight support so you are not
              spending hours chasing loads that do not fit your operation.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 sm:w-auto"
              >
                Request a dispatch review
                <ArrowRightIcon />
              </Link>
              <Link
                href="/about/"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:bg-white/10 sm:w-auto"
              >
                Learn about our approach
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
