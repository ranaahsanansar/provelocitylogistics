import Link from "next/link";
import { Container } from "./_components/container";
import { SectionHeading } from "./_components/section-heading";
import {
  ArrowRightIcon,
  CheckIcon,
  ChartIcon,
  ClockIcon,
  HeadsetIcon,
  RouteIcon,
  ShieldIcon,
  TruckIcon,
} from "./_components/icons";
import {
  coveragePoints,
  faqs,
  heroBullets,
  industries,
  processSteps,
  services,
  stats,
  testimonials,
} from "./_data/site";

const serviceIcons = [TruckIcon, ChartIcon, HeadsetIcon, RouteIcon, ShieldIcon, ClockIcon];

export default function Home() {
  return (
    <div className="pb-8">
      <section className="relative overflow-hidden">
        <Container className="pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-3xl">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-red-300/20 bg-red-300/10 px-3 py-2 text-xs font-medium text-red-200 sm:px-4 sm:text-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-red-300" />
                Dispatching Services USA for owner-operators and small fleets
              </div>
              <h1 className="mt-6 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance text-slate-50 sm:text-5xl lg:text-7xl">
                Freight dispatching built to keep your truck loaded and your week
                profitable.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
                We handle load booking, broker communication, and rate
                negotiation for trucking businesses that want a cleaner, more
                responsive dispatch operation across the USA.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-400 sm:w-auto"
                >
                  Book a free dispatch review
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-red-300/30 hover:bg-white/10 sm:w-auto"
                >
                  Explore services
                </Link>
              </div>

              <ul className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-3">
                {heroBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red-400/15 text-red-300">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <span className="pt-0.5">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-red-500/10 blur-3xl" />
              <div className="glass-panel relative overflow-hidden rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-display text-lg font-semibold text-slate-50 sm:text-xl">
                      Operations Control Tower
                    </p>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      Live-style dispatch snapshot for the day
                    </p>
                  </div>
                  <span className="w-fit rounded-full border border-red-300/20 bg-red-300/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-red-200 sm:text-xs sm:tracking-[0.25em]">
                    Active
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/8 bg-slate-900/80 p-4 sm:p-5">
                    <p className="text-sm text-slate-400">Today&apos;s lane focus</p>
                    <p className="mt-2 font-display text-xl font-semibold text-slate-50 sm:text-2xl">
                      Southeast to Midwest
                    </p>
                    <div className="mt-4 flex items-end gap-2 sm:gap-3">
                      <div className="h-20 w-2 rounded-full bg-slate-800 sm:h-24" />
                      <div className="h-14 w-2 rounded-full bg-zinc-600 sm:h-16" />
                      <div className="h-24 w-2 rounded-full bg-red-400 sm:h-28" />
                      <div className="h-[4.5rem] w-2 rounded-full bg-stone-500 sm:h-20" />
                      <div className="h-10 w-2 rounded-full bg-slate-700 sm:h-12" />
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/8 bg-slate-900/80 p-4 sm:p-5">
                    <p className="text-sm text-slate-400">Recent support actions</p>
                    <ul className="mt-3 grid gap-3 text-sm text-slate-200">
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-red-300" />
                        <span>Broker rate confirmed and pickup scheduled.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-zinc-500" />
                        <span>Deadhead plan adjusted for better margin.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-red-400" />
                        <span>Driver updated before arrival at shipper.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/8 bg-white/5 p-4 sm:p-5">
                    <p className="text-sm text-slate-400">Average response</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                      10 min
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white/8 bg-white/5 p-4 sm:p-5">
                    <p className="text-sm text-slate-400">Coverage</p>
                    <p className="mt-2 font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                      48 states
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-3xl p-4 sm:p-5">
                <p className="font-display text-2xl font-semibold text-slate-50 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-6 sm:py-10">
        <Container>
          <div className="rounded-[1.5rem] border border-white/8 bg-white/5 px-4 py-5 sm:rounded-[2rem] sm:px-6 sm:py-6">
            <p className="text-center text-xs uppercase tracking-[0.35em] text-slate-400">
              Built for common USA trucking equipment and operations
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/8 bg-slate-900/60 px-4 py-3 text-center"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="services" className="py-16 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="A dispatch setup that feels like an in-house operations team."
            description="We focus on the work that actually moves revenue: finding freight, qualifying brokers, negotiating rates, and keeping communication tight from booking to delivery."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:mt-12 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];

              return (
                <article
                  key={service.title}
                className="glass-panel group rounded-[1.5rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-red-300/20 sm:rounded-[1.75rem] sm:p-6"
              >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-300/10 text-red-300">
                    <Icon />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-50 sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Why Choose Us"
                title="A dispatch partner that feels fast, clear, and built around your margins."
                description="We keep the workflow simple: better freight choices, cleaner communication, and a tighter plan for every load. No clutter, no corporate noise, just dispatch support that helps your truck stay profitable."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {coveragePoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-3xl border border-white/8 bg-white/5 px-4 py-4 sm:px-5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-red-300/10 text-red-300">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <p className="text-sm font-medium text-slate-100">{point}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-zinc-300/10 text-zinc-300">
                    <RouteIcon />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                      Smart lane strategy
                    </p>
                    <p className="text-sm text-slate-400">
                      We target freight that fits your truck, equipment, and preferred lanes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-red-300/10 text-red-300">
                    <ShieldIcon />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                      Broker screening
                    </p>
                    <p className="text-sm text-slate-400">
                      Better communication, cleaner paperwork, and fewer surprises.
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-stone-300/10 text-stone-300">
                    <HeadsetIcon />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                      Driver-first support
                    </p>
                    <p className="text-sm text-slate-400">
                      Fast answers when a pickup issue or rate question comes up.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Process"
            title="A clear workflow from first review to booked freight."
            description="You should always know where the load is, what the broker said, and what happens next. We keep the operations loop short and predictable."
            center
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {processSteps.map((item) => (
              <article
                key={item.step}
                className="glass-panel rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-6"
              >
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-red-300 sm:text-xs sm:tracking-[0.32em]">
                  {item.step}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-50 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16 lg:py-28">
        <Container>
          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr] xl:items-start">
            <div>
              <SectionHeading
                eyebrow="Testimonials"
                title="Trusted by operators who want more control and less downtime."
                description="The right dispatch partner should feel calm, organized, and quick to act. That's the standard we designed this service around."
              />

              <div className="mt-6 grid gap-4 sm:mt-8 sm:gap-5">
                {testimonials.map((item) => (
                  <blockquote
                    key={item.name}
                    className="glass-panel rounded-[1.25rem] p-4 sm:rounded-[1.75rem] sm:p-6"
                  >
                    <p className="text-sm leading-6 text-slate-200 sm:text-base sm:leading-8">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="mt-3 sm:mt-5">
                      <p className="font-semibold text-slate-50">{item.name}</p>
                      <p className="text-sm text-slate-400">{item.role}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-[1.25rem] p-4 sm:rounded-[2rem] sm:p-7">
              <p className="max-w-md font-display text-lg font-semibold text-slate-50 sm:text-3xl">
                Freight support that feels precise.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:mt-4 sm:leading-7 sm:text-base">
                If you want a dispatch desk that is built for speed, structure,
                and responsive communication, we&apos;re ready to help.
              </p>
              <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-4">
                <div className="rounded-3xl border border-white/8 bg-slate-900/80 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">Phone</p>
                  <a
                    href="tel:+15512460317"
                    className="mt-2 block break-words font-display text-base font-semibold text-slate-50 sm:text-xl"
                  >
                    +1 (551) 246-0317
                  </a>
                </div>
                <div className="rounded-3xl border border-white/8 bg-slate-900/80 p-4 sm:p-5">
                  <p className="text-sm text-slate-400">Email</p>
                  <a
                    href="mailto:provelocitylogistics@gmail.com"
                    className="mt-2 block break-words font-display text-base font-semibold text-slate-50 sm:text-xl"
                  >
                    provelocitylogistics@gmail.com
                  </a>
                </div>
                <Link
                  href="/contact/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-red-400 sm:w-auto sm:px-6"
                >
                  Start the conversation
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Straight answers for carriers exploring dispatch support."
            description="A clear service page should answer the practical questions before a call ever happens."
          />

          <div className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-2">
            {faqs.map((item) => (
              <div key={item.question} className="glass-panel rounded-[1.5rem] p-5 sm:p-6">
                <h3 className="font-display text-base font-semibold text-slate-50 sm:text-lg">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-28">
        <Container>
          <div className="glass-panel rounded-[1.5rem] px-4 py-8 sm:rounded-[2rem] sm:px-6 sm:py-10 lg:px-10 lg:py-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-red-300 sm:text-xs sm:tracking-[0.32em]">
                  Ready to move freight
                </p>
                <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl lg:text-4xl">
                  Let&apos;s turn your truck into a cleaner, more consistent
                  operation.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  Request a dispatch review and we&apos;ll walk through your
                  equipment, lanes, and goals so the support plan makes sense
                  from day one.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-red-400 sm:w-auto"
                >
                  Get a free review
                  <ArrowRightIcon />
                </Link>
                <a
                  href="tel:+19178183939"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-red-300/30 hover:bg-white/10 sm:w-auto"
                >
                  Call +1 (917) 818-3939
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
