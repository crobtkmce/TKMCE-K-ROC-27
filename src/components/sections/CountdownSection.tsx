
import { useEffect, useState } from "react";
import { CalendarDays, Clock3 } from "lucide-react";

const EVENT_DATE = new Date("2027-02-20T00:00:00+05:30").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const difference = EVENT_DATE - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const timeUnits = [
  { key: "days", label: "DAYS" },
  { key: "hours", label: "HOURS" },
  { key: "minutes", label: "MINUTES" },
  { key: "seconds", label: "SECONDS" },
] as const;

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const eventStarted = EVENT_DATE <= Date.now();

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-kroc-magenta/20 py-16 md:py-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-kroc-pink/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-kroc-orange/10 blur-[100px]" />

      <div className="container-max relative">
        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-kroc-pink/30 bg-kroc-pink/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-kroc-pink">
            <Clock3 size={14} />
            {eventStarted ? "EVENT IS HERE" : "THE COUNTDOWN BEGINS"}
          </div>

          <h2 className="font-display text-3xl font-extrabold sm:text-4xl md:text-5xl">
            {eventStarted ? (
              <>
                The wait is <span className="text-kroc-pink">over!</span>
              </>
            ) : (
              <>
                Something big is{" "}
                <span className="bg-gradient-to-r from-kroc-pink to-kroc-orange bg-clip-text text-transparent">
                  approaching.
                </span>
              </>
            )}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Get ready for two days of robotics, technology, creativity and
            competition at TKM College of Engineering.
          </p>

          {/* Countdown */}
          <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-5 md:gap-7">
            {timeUnits.map((unit) => (
              <div
                key={unit.key}
                className="glass-effect rounded-2xl px-2 py-6 sm:px-4 sm:py-8"
              >
                <div className="font-display text-3xl font-extrabold tabular-nums text-white sm:text-4xl md:text-6xl">
                  {String(timeLeft[unit.key]).padStart(2, "0")}
                </div>

                <div className="mt-2 text-[9px] font-bold tracking-[0.18em] text-kroc-pink sm:text-xs">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 inline-flex items-center gap-2 text-sm text-white/50">
            <CalendarDays size={16} className="text-kroc-pink" />
            20–21 February 2027 · TKMCE, Kollam
          </div>

        </div>
      </div>
    </section>
  );
}
