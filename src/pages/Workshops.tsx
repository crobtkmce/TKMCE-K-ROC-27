
import {
  Bot,
  Cpu,
  Trophy,
  Target,
  Swords,
  CircleDot,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const competitions = [
  {
    number: "01",
    title: "8 kg RoboWar",
    icon: Swords,
    description:
      "Design and build a combat robot weighing up to the specified competition limit. Put your engineering, strategy and control skills to the test in the arena.",
    tags: ["Robot Combat", "8 kg Category"],
  },
  {
    number: "02",
    title: "1 kg RoboWar with Weapons",
    icon: Zap,
    description:
      "A lightweight robot combat challenge where participants demonstrate compact engineering, effective mechanisms and strategic control.",
    tags: ["Robot Combat", "1 kg Category"],
  },
  {
    number: "03",
    title: "Line Follower",
    icon: CircleDot,
    description:
      "Build an autonomous robot capable of detecting and following a predefined track accurately and efficiently.",
    tags: ["Autonomous Robotics", "Track Navigation"],
  },
  {
    number: "04",
    title: "RoboSoccer",
    icon: Bot,
    description:
      "Bring robotics and football together. Design and control robots to compete in a game that tests coordination, movement and strategy.",
    tags: ["Robot Game", "Control and Strategy"],
  },
];

function Robotics() {
  return (
    <main className="min-h-screen page-atmosphere pt-20">
      <section className="section-padding pb-14">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 via-kroc-magenta/20 to-kroc-orange/10 p-7 md:p-14">
              <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-kroc-pink/10 blur-3xl" />

              <div className="relative z-10 max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-kroc-orange/30 bg-kroc-orange/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                  <Cpu size={15} />
                  BUILD. COMPETE. CONQUER.
                </span>

                <h1 className="mt-8 font-display text-5xl font-bold md:text-7xl">
                  Robotics <span className="text-kroc-pink">Competitions</span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
                  From autonomous navigation to robot combat, K-ROC '27
                  brings together robotics enthusiasts to design, build
                  and compete. Test your engineering skills and bring
                  your creations to the arena.
                </p>

                <a href="#competitions" className="btn-primary mt-9 inline-flex">
                  Explore Competitions <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="pointer-events-none absolute bottom-0 right-0 hidden p-10 opacity-10 md:block">
                <Bot size={230} strokeWidth={0.7} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-max pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Swords, value: "02", label: "Combat Categories" },
            { icon: CircleDot, value: "01", label: "Autonomous Navigation" },
            { icon: Trophy, value: "01", label: "Robot Game" },
            { icon: Target, value: "04", label: "Competitions" },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.label} variant="up" delay={index * 80}>
                <div className="motion-card glass-effect h-full rounded-2xl border border-white/10 p-6">
                  <Icon className="mb-5 h-7 w-7 text-kroc-orange" />
                  <p className="font-display text-3xl font-bold text-kroc-pink">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-white/50">{item.label}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section
        id="competitions"
        className="section-padding scroll-mt-24 bg-white/[0.025]"
      >
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                FIND YOUR ARENA
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                The <span className="text-kroc-pink">Competitions.</span>
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-white/55">
                Four different challenges. Different engineering skills.
                One platform to demonstrate what you can build.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {competitions.map((event, index) => {
              const Icon = event.icon;

              return (
                <Reveal key={event.number} variant="up" delay={index * 90}>
                  <article className="motion-card glass-effect h-full rounded-3xl border border-white/10 p-7 md:p-9">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                        <Icon size={28} />
                      </div>
                      <span className="font-display text-4xl font-bold text-white/10">
                        {event.number}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-2xl font-bold">
                      {event.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-white/55">
                      {event.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {event.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/55"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-max py-20">
        <Reveal variant="scale">
          <div className="rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 text-center md:p-12">
            <Trophy className="mx-auto mb-5 h-10 w-10 text-kroc-orange" />
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Ready to Enter the{" "}
              <span className="text-kroc-pink">Arena?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-white/55">
              Prepare your robot, bring your ideas to life and be part
              of the robotics action at TKMCE Kerala RoboCup '27.
            </p>
            <a href="/register" className="btn-primary mt-8 inline-flex">
              Registration Information
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default Robotics;