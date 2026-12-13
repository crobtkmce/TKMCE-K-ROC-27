
import {
  CalendarDays,
  Clock,
  MapPin,
} from "lucide-react";

import Reveal from "../components/ui/Reveal";
import { scheduleInfo, scheduleDays } from "../data/schedule";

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
              Explore the events, competitions and activities
              scheduled for TKMCE Kerala RoboCup '27.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Event information */}
      <section className="container-max pb-16">
        <Reveal variant="scale">
          <div className="grid gap-5 rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 to-kroc-orange/10 p-7 md:grid-cols-3 md:p-9">

            <InfoItem
              icon={<CalendarDays size={24} />}
              label="EVENT DATES"
              value={scheduleInfo.dates}
            />

            <InfoItem
              icon={<Clock size={24} />}
              label="DURATION"
              value={scheduleInfo.duration}
            />

            <InfoItem
              icon={<MapPin size={24} />}
              label="VENUE"
              value={scheduleInfo.venue}
            />

          </div>
        </Reveal>
      </section>

      {/* Schedule days */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">

          <Reveal variant="up">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                THE EXPERIENCE
              </p>

              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Event <span className="text-kroc-pink">Timeline</span>
              </h2>
            </div>
          </Reveal>

          <div className="mx-auto max-w-5xl space-y-16">

            {scheduleDays.map((day, dayIndex) => {
              const DayIcon = day.icon;

              return (
                <Reveal
                  key={day.id}
                  variant="up"
                  delay={dayIndex * 100}
                >
                  <div className="glass-effect overflow-hidden rounded-3xl border border-white/10">

                    {/* Day heading */}
                    <div className="flex flex-col justify-between gap-5 border-b border-white/10 bg-gradient-to-r from-kroc-magenta/40 to-transparent p-7 md:flex-row md:items-center md:p-9">

                      <div>
                        <span className="inline-block rounded-full bg-kroc-pink/10 px-4 py-2 text-xs font-bold tracking-widest text-kroc-pink">
                          {day.day}
                        </span>

                        <p className="mt-4 text-sm font-medium text-kroc-orange">
                          {day.date}
                        </p>

                        <h3 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                          {day.title}
                        </h3>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
                          {day.description}
                        </p>
                      </div>

                      <DayIcon className="h-10 w-10 shrink-0 text-kroc-orange" />
                    </div>

                    {/* Events */}
                    <div className="p-5 md:p-9">

                      {day.events.length > 0 ? (
                        <div className="space-y-5">

                          {day.events.map((event, eventIndex) => (
                            <Reveal
                              key={event.id}
                              variant="left"
                              delay={eventIndex * 70}
                            >
                              <article className="motion-card rounded-2xl border border-white/10 bg-white/[0.035] p-5 md:p-6">

                                <div className="flex flex-col gap-4 md:flex-row md:items-start">

                                  {/* Time */}
                                  <div className="shrink-0 md:w-48">
                                    <div className="inline-flex items-center gap-2 rounded-lg bg-kroc-pink/10 px-3 py-2 text-sm font-semibold text-kroc-pink">
                                      <Clock size={15} />
                                      {event.time}
                                    </div>
                                  </div>

                                  {/* Details */}
                                  <div className="min-w-0 flex-1">

                                    <div className="flex flex-wrap items-center gap-3">
                                      <h4 className="font-display text-xl font-bold">
                                        {event.title}
                                      </h4>

                                      <span className="rounded-full bg-kroc-orange/10 px-3 py-1 text-xs font-semibold text-kroc-orange">
                                        {event.category}
                                      </span>
                                    </div>

                                    <p className="mt-3 text-sm leading-7 text-white/55">
                                      {event.description}
                                    </p>

                                    {event.venue && (
                                      <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
                                        <MapPin size={14} />
                                        {event.venue}
                                      </div>
                                    )}

                                  </div>
                                </div>
                              </article>
                            </Reveal>
                          ))}

                        </div>
                      ) : (
                        <p className="py-8 text-center text-sm text-white/40">
                          Schedule details will be announced soon.
                        </p>
                      )}

                    </div>
                  </div>
                </Reveal>
              );
            })}

          </div>
        </div>
      </section>

      {/* Footer announcement */}
      {/* <section className="section-padding">
        <div className="container-max">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 via-kroc-magenta/30 to-kroc-orange/10 p-9 text-center md:p-14">

              <Sparkles className="mx-auto mb-6 h-10 w-10 text-kroc-orange" />

              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                STAY TUNED
              </p>

              <h2 className="font-display text-3xl font-bold md:text-5xl">
                More Exciting Experiences
                <span className="text-kroc-pink"> Await</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl leading-8 text-white/60">
                Follow our updates for the latest announcements
                regarding events and activities.
              </p>

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-kroc-pink/20" />
              <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-kroc-orange/20" />

            </div>
          </Reveal>
        </div>
      </section> */}

    </main>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-kroc-pink/15 text-kroc-pink">
        {icon}
      </div>

      <div>
        <p className="text-xs text-white/50">{label}</p>
        <p className="mt-1 font-semibold">{value}</p>
      </div>
    </div>
  );
}
