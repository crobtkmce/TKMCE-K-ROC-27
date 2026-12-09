
import {
  CalendarDays,
  Clock,
  MapPin,
  Bot,
  Rocket,
  Sparkles,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const days = [
  {
    day: "DAY 01",
    date: "20 February 2027",
    title: "Innovation Begins",
    description:
      "The first day of K-ROC '27 brings together participants, innovators and robotics enthusiasts for two days of technology and creativity.",
    icon: Rocket,
  },
  {
    day: "DAY 02",
    date: "21 February 2027",
    title: "Innovation Continues",
    description:
      "A continuation of the K-ROC experience, bringing the festival's competitions, ideas and innovations together.",
    icon: Bot,
  },
];

export default function Schedule() {
  return (
    <main className="min-h-screen pt-20 page-atmosphere">
      {/* Header */}
      <section className="section-padding pb-12">
        <div className="container-max text-center">
          <Reveal variant="blur">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-kroc-pink">
              TWO DAYS. ONE BIG EXPERIENCE.
            </p>

            <h1 className="font-display text-5xl font-bold md:text-7xl">
              Event <span className="text-kroc-pink">Schedule</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/60">
              Get ready for two days of robotics, innovation,
              technology and exciting experiences at TKMCE.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Event information */}
      <section className="container-max pb-16">
        <Reveal variant="scale">
          <div className="grid gap-5 rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 to-kroc-orange/10 p-7 md:grid-cols-3 md:p-9">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-kroc-pink/15 text-kroc-pink">
                <CalendarDays size={24} />
              </div>
              <div>
                <p className="text-xs text-white/50">EVENT DATES</p>
                <p className="mt-1 font-semibold">20–21 February 2027</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-kroc-pink/15 text-kroc-pink">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs text-white/50">DURATION</p>
                <p className="mt-1 font-semibold">2 Days</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-kroc-pink/15 text-kroc-pink">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs text-white/50">VENUE</p>
                <p className="mt-1 font-semibold">TKMCE, Kollam</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Day overview */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="up">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                THE EXPERIENCE
              </p>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Two Days of <span className="text-kroc-pink">Innovation</span>
              </h2>
            </div>
          </Reveal>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute bottom-10 left-6 top-10 w-px bg-gradient-to-b from-kroc-pink via-kroc-orange to-transparent md:left-1/2" />

            <div className="space-y-10">
              {days.map((day, index) => {
                const Icon = day.icon;

                return (
                  <Reveal
                    key={day.day}
                    variant={index === 0 ? "left" : "right"}
                    delay={index * 150}
                  >
                    <div
                      className={`relative flex items-center gap-6 pl-14 md:pl-0 ${
                        index % 2 === 0
                          ? "md:flex-row"
                          : "md:flex-row-reverse"
                      }`}
                    >
                      <div className="absolute left-[13px] top-8 z-10 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#26001F] bg-kroc-pink shadow-[0_0_20px_rgba(240,43,114,0.5)] md:left-1/2 md:-translate-x-1/2" />

                      <div className="glass-effect motion-card w-full rounded-3xl border border-white/10 p-7 md:w-[calc(50%-35px)] md:p-9">
                        <div className="mb-6 flex items-center justify-between">
                          <span className="rounded-full bg-kroc-pink/10 px-4 py-2 text-xs font-bold tracking-widest text-kroc-pink">
                            {day.day}
                          </span>
                          <Icon className="h-7 w-7 text-kroc-orange" />
                        </div>

                        <p className="text-sm font-medium text-kroc-orange">
                          {day.date}
                        </p>

                        <h3 className="mt-3 font-display text-2xl font-bold">
                          {day.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-white/55">
                          {day.description}
                        </p>
                      </div>

                      <div className="hidden flex-1 md:block" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Schedule announcement */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 via-kroc-magenta/30 to-kroc-orange/10 p-9 text-center md:p-14">
              <Sparkles className="mx-auto mb-6 h-10 w-10 text-kroc-orange" />

              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                STAY TUNED
              </p>

              <h2 className="font-display text-3xl font-bold md:text-5xl">
                Detailed Schedule
                <span className="text-kroc-pink"> Coming Soon</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-white/60">
                The detailed event timetable and activity timings
                will be announced soon. Keep an eye on this page
                for the latest updates.
              </p>

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-kroc-pink/20" />
              <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-kroc-orange/20" />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
