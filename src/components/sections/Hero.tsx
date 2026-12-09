
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, CalendarDays } from "lucide-react";

import heroImage from "../../assets/images/humanoid.png";
import crobLogo from "../../assets/images/crob-logo.png";
import tkmLogo from "../../assets/images/tkm-logo.webp";

const EVENT_DATE = new Date("2027-02-20T00:00:00+05:30").getTime();

function getTimeLeft() {
  const difference = Math.max(0, EVENT_DATE - Date.now());

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const countdownUnits = [
  { key: "days", label: "D" },
  { key: "hours", label: "H" },
  { key: "minutes", label: "M" },
  { key: "seconds", label: "S" },
] as const;

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const eventStarted = EVENT_DATE <= Date.now();

  return (
    <section
      id="home"
      className="kroc-hero relative min-h-screen overflow-hidden pt-24"
    >
      {/* Ambient background */}
      <div className="hero-ambient" />
      <div className="hero-grid" />

      {/* Animated orbital rings */}
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />
      <div className="hero-orbit hero-orbit-three" />

      {/* Moving energy arcs */}
      <div className="hero-energy hero-energy-one" />
      <div className="hero-energy hero-energy-two" />

      {/* Floating particles */}
      <div className="hero-particle particle-one" />
      <div className="hero-particle particle-two" />
      <div className="hero-particle particle-three" />
      <div className="hero-particle particle-four" />
      <div className="hero-particle particle-five" />

      <div className="container-max relative z-10">
        {/* Top identity and countdown row */}
        <div className="hero-topbar">
          <div className="hero-logo-wrap hero-crob-logo">
            <img src={crobLogo} alt="C-ROB" />
          </div>

          <div className="hero-countdown">
            <div className="hero-countdown-heading">
              <CalendarDays size={13} />
              <span>{eventStarted ? "EVENT IS HERE" : "COUNTDOWN TO K-ROC '27"}</span>
            </div>

            <div className="hero-countdown-units">
              {countdownUnits.map((unit) => (
                <div key={unit.key} className="hero-countdown-unit">
                  <span>
                    {String(timeLeft[unit.key]).padStart(2, "0")}
                  </span>
                  <small>{unit.label}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-logo-wrap hero-tkm-logo">
            <img src={tkmLogo} alt="TKM College of Engineering" />
          </div>
        </div>

        {/* Main hero */}
        <div className="grid items-center gap-5 py-8 lg:grid-cols-2 lg:gap-0 lg:py-4">
          {/* Humanoid visual */}
          <div className="relative order-1 flex h-[390px] items-center justify-center sm:h-[500px] lg:order-1 lg:h-[650px]">
            <div className="hero-robot-glow" />
            <div className="hero-scan-line" />
            <div className="hero-robot-rings" />

            <img
              src={heroImage}
              alt="K-ROC humanoid robot artwork"
              className="relative z-10 h-full w-full object-contain object-center"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 65%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 65%, transparent 100%)",
              }}
            />
          </div>

          {/* Event title and information */}
          <div className="relative z-20 order-2 pb-16 text-center lg:order-2 lg:pb-20 lg:text-left">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-kroc-pink/30 bg-kroc-pink/10 px-4 py-2 text-xs font-bold tracking-[0.18em] text-kroc-pink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-kroc-orange opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-kroc-orange" />
              </span>
              20–21 FEBRUARY 2027 · KERALA, INDIA
            </div>

            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-white/55">
              TKM COLLEGE OF ENGINEERING PRESENTS
            </p>

            <h1 className="kroc-title">
              <span className="kroc-title-main">K-ROC</span>
              <span> </span>
              <span className="kroc-title-year">'27</span>
            </h1>

            <div className="hero-title-line" />

            <p className="mt-5 font-display text-lg font-semibold tracking-wide text-white/85 sm:text-xl">
              TKMCE Kerala RoboCup '27
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg lg:mx-0">
              Where innovation meets intelligence. Experience two days of
              robotics, technology, creativity and competition.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link to="/events" className="btn-primary">
                Explore the Event <ArrowUpRight size={18} />
              </Link>

              <Link to="/register" className="btn-secondary">
                Register Now
              </Link>
            </div>

            <a
              href="#about"
              className="mt-12 inline-flex items-center gap-4 text-xs tracking-widest text-white/40 transition hover:text-kroc-pink"
            >
              <span className="h-px w-12 bg-kroc-pink/50" />
              SCROLL TO EXPLORE
              <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
