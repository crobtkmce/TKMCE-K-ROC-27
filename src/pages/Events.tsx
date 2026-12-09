
import {
  Bot,
  Code2,
  Lightbulb,
  Rocket,
  Cpu,
  Car,
  Trophy,
  Clock,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const roboticsEvents = [
  {
    title: "8 Kg RoboWar",
    description: "A heavyweight robotics battle competition.",
    icon: Bot,
  },
  {
    title: "500 g RoboWar with Weapon",
    description: "A lightweight RoboWar competition.",
    icon: Bot,
  },
  {
    title: "Line Follower",
    description: "Robots navigate a predefined track by following a line.",
    icon: Cpu,
  },
  {
    title: "RoboSoccer",
    description: "Robotics meets the excitement of football.",
    icon: Trophy,
  },
  {
    title: "RC Car Racing",
    description: "A racing competition featuring remote-controlled cars.",
    icon: Car,
  },
];

function Events() {
  return (
    <div className="min-h-screen pt-20 page-atmosphere">
      {/* Page heading */}
      <section className="section-padding pb-10">
        <div className="container-max text-center">
          <Reveal variant="blur">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-kroc-pink">
              EXPLORE WHAT'S POSSIBLE
            </p>
            <h1 className="font-display text-5xl font-bold md:text-6xl">
              Events <span className="text-kroc-pink">& Competitions</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/60">
              From industry-driven challenges to innovative project exhibitions
              and exciting robotics competitions, discover what awaits at
              TKMCE Kerala RoboCup '27.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hireathon */}
      <section className="container-max pb-20">
        <Reveal variant="scale">
          <div className="event-motion overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/70 to-kroc-orange/20 p-7 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="rounded-full bg-kroc-orange/20 px-4 py-2 text-xs font-bold tracking-widest text-orange-300">
                INDUSTRY CHALLENGE
              </span>
              <span className="flex items-center gap-2 text-sm font-semibold text-white/80">
                <Clock size={17} /> 24-Hour Challenge
              </span>
            </div>

            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <div>
                <Code2 className="mb-5 h-10 w-10 text-kroc-orange" />
                <h2 className="font-display text-4xl font-bold md:text-5xl">
                  Hireathon
                </h2>
                <p className="mt-6 leading-8 text-white/75">
                  A 24-hour non-stop challenge connecting student talent with
                  participating companies through real-world hardware,
                  software, and integrated engineering problems.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/10 p-6">
                <h3 className="mb-5 text-lg font-bold">Challenge Highlights</h3>
                <ul className="space-y-4 text-sm leading-7 text-white/75">
                  <li>• Teams of up to 4, across Kerala</li>
                  <li>• Up to 20 teams selected via screening</li>
                  <li>• Team and individual evaluation</li>
                  <li>• Certificates and rankings for all teams</li>
                  <li>• Potential internship recruitment based on practical skills</li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Project Expos */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="left">
            <div className="mb-12">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                IDEAS INTO REALITY
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                Project <span className="text-kroc-pink">Expos</span>
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/60">
                Platforms to showcase products, prototypes, creative concepts,
                and practical engineering solutions.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal variant="left">
              <article className="event-motion glass-effect motion-card h-full rounded-3xl p-8">
                <Rocket className="mb-6 h-9 w-9 text-kroc-orange" />
                <p className="mb-3 text-xs font-bold tracking-widest text-kroc-pink">
                  PROJECT EXPO 01
                </p>
                <h3 className="font-display text-2xl font-bold">
                  Startup and Product Exhibition
                </h3>
                <p className="mt-5 leading-8 text-white/65">
                  An exhibition platform for startups from across Kerala to
                  showcase their products, prototypes, and innovative solutions,
                  with opportunities for direct interaction with potential
                  investors and startup ecosystem representatives.
                </p>
              </article>
            </Reveal>

            <Reveal variant="right" delay={120}>
              <article className="event-motion glass-effect motion-card h-full rounded-3xl p-8">
                <Lightbulb className="mb-6 h-9 w-9 text-kroc-orange" />
                <p className="mb-3 text-xs font-bold tracking-widest text-kroc-pink">
                  PROJECT EXPO 02
                </p>
                <h3 className="font-display text-2xl font-bold">
                  Student Innovation Exhibition
                </h3>
                <p className="mt-2 text-sm font-semibold text-kroc-orange">
                  Theme: Make It Simple
                </p>
                <p className="mt-5 leading-8 text-white/65">
                  An exhibition exclusively for school and college students
                  to present their projects and prototypes before an
                  evaluation panel.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/5 p-5">
                    <Cpu className="mb-3 h-6 w-6 text-kroc-pink" />
                    <h4 className="font-bold">IoT Category</h4>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      Basic models and creative robotic concepts.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-5">
                    <Bot className="mb-3 h-6 w-6 text-kroc-pink" />
                    <h4 className="font-bold">Robotics Category</h4>
                    <p className="mt-2 text-sm leading-6 text-white/55">
                      Advanced robotics designs and real-world
                      problem-solving prototypes.
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Robotics Competitions */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                BUILD. COMPETE. CONQUER.
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                Robotics <span className="text-kroc-pink">Competitions</span>
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/60">
                Put your engineering skills to the test across a range of
                robotics competitions.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roboticsEvents.map((event, index) => {
              const Icon = event.icon;

              return (
                <Reveal
                  key={event.title}
                  variant="up"
                  delay={(index % 3) * 110}
                >
                  <article className="event-motion glass-effect motion-card group h-full rounded-3xl p-7">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                        <Icon size={28} />
                      </div>
                      <span className="font-display text-3xl font-bold text-white/15">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-8 font-display text-xl font-bold">
                      {event.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {event.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Events;
