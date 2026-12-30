
import {
  Mail,
  MapPin,
  CalendarDays,
  Building2,
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Clock,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";

const contactEmail = "crob@tkmce.ac.in";

function Contact() {
  return (
    <main className="min-h-screen page-atmosphere pt-20">
      {/* Hero */}
      <section className="section-padding pb-14">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 via-kroc-magenta/20 to-kroc-orange/10 p-8 md:p-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-kroc-pink/10 blur-3xl" />

              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-kroc-orange/30 bg-kroc-orange/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                  <MessageCircle size={15} />
                  WE'RE HERE TO HELP
                </span>

                <h1 className="mt-8 font-display text-5xl font-bold md:text-7xl">
                  Get in <span className="text-kroc-pink">Touch.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
                  Have questions about registrations, competitions,
                  exhibitions or participation? Get in touch with the
                  organising team of TKMCE Kerala RoboCup '27.
                </p>

                <a
                  href={`mailto:${contactEmail}`}
                  className="btn-primary mt-9 inline-flex"
                >
                  Email the Organisers <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="pointer-events-none absolute bottom-0 right-0 hidden p-10 opacity-10 md:block">
                <MessageCircle size={220} strokeWidth={0.7} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact information */}
      <section className="container-max pb-20">
        <Reveal variant="blur">
          <div className="mb-10">
            <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
              CONTACT INFORMATION
            </p>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Let's <span className="text-kroc-pink">Connect.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Email */}
          <Reveal variant="left">
            <a
              href={`mailto:${contactEmail}`}
              className="motion-card glass-effect group block h-full rounded-3xl border border-white/10 p-7 transition hover:border-kroc-pink/40 md:p-9"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                  <Mail size={28} />
                </div>
                <ArrowUpRight
                  className="text-white/30 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-kroc-pink"
                  size={22}
                />
              </div>

              <p className="mt-8 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                EMAIL
              </p>
              <h3 className="mt-3 font-display text-xl font-bold">
                Write to the Organising Team
              </h3>
              <p className="mt-3 break-all text-sm text-white/60">
                {contactEmail}
              </p>
              <p className="mt-6 text-xs font-semibold text-kroc-pink">
                SEND AN EMAIL →
              </p>
            </a>
          </Reveal>

          {/* Venue */}
          <Reveal variant="right" delay={100}>
            <a
              href="https://www.google.com/maps/search/?api=1&query=TKM+College+of+Engineering+Kollam+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="motion-card glass-effect group block h-full rounded-3xl border border-white/10 p-7 transition hover:border-kroc-orange/40 md:p-9"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-orange/10 text-kroc-orange">
                  <MapPin size={28} />
                </div>
                <ExternalLink
                  className="text-white/30 transition group-hover:text-kroc-orange"
                  size={20}
                />
              </div>

              <p className="mt-8 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                EVENT VENUE
              </p>
              <h3 className="mt-3 font-display text-xl font-bold">
                TKM College of Engineering
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                Karicode, Kollam, Kerala, India.
              </p>
              <p className="mt-6 text-xs font-semibold text-kroc-orange">
                VIEW LOCATION →
              </p>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Event details */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="up">
            <div className="mb-10 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                MARK YOUR CALENDAR
              </p>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                See You at <span className="text-kroc-pink">K-ROC '27.</span>
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="glass-effect rounded-2xl border border-white/10 p-6 text-center">
                <CalendarDays className="mx-auto mb-4 h-8 w-8 text-kroc-pink" />
                <p className="text-xs font-bold tracking-widest text-white/40">
                  EVENT DATES
                </p>
                <p className="mt-3 font-display text-lg font-bold">
                  20–21 February 2027
                </p>
              </div>

              <div className="glass-effect rounded-2xl border border-white/10 p-6 text-center">
                <Building2 className="mx-auto mb-4 h-8 w-8 text-kroc-orange" />
                <p className="text-xs font-bold tracking-widest text-white/40">
                  ORGANISER
                </p>
                <p className="mt-3 font-display text-lg font-bold">
                  C-ROB, TKMCE
                </p>
              </div>

              <div className="glass-effect rounded-2xl border border-white/10 p-6 text-center">
                <Globe className="mx-auto mb-4 h-8 w-8 text-kroc-pink" />
                <p className="text-xs font-bold tracking-widest text-white/40">
                  EVENT
                </p>
                <p className="mt-3 font-display text-lg font-bold">
                  Kerala RoboCup '27
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-max py-20">
        <Reveal variant="scale">
          <div className="rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 text-center md:p-12">
            <Clock className="mx-auto mb-5 h-9 w-9 text-kroc-orange" />

            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Ready to be part of{" "}
              <span className="text-kroc-pink">K-ROC '27?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">
              Explore the competitions and exhibitions, and get ready
              for two days of robotics, technology and innovation.
            </p>

            <Link to="/events" className="btn-primary mt-8 inline-flex">
              Explore Events <ArrowUpRight size={18} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default Contact;
