
import { ExternalLink, Clock, Code2, Lightbulb, Bot } from "lucide-react";
import Reveal from "../components/ui/Reveal";

// Paste the Vihaya registration URLs here
const REGISTRATION_LINKS = {
  hireathonSoftware: "https://vihaya.app/events/k-roc-27/hireathon---software",
  hireathonHardware: "https://vihaya.app/events/k-roc-27/hireathon---hardware--software",
  startupExpo: "",
  studentExpo: "",
  robowar8kg: "",
  robowar1kg: "",
  lineFollower: "",
  roboSoccer: "",
};

const eventGroups = [
  {
    id: "hireathon",
    number: "01",
    title: "Hireathon",
    description:
      "Challenge yourself with real-world hardware and software problems presented by participating companies.",
    icon: Code2,
    events: [
      {
        id: "hireathonSoftware",
        title: "Software Challenge",
        description:
          "Build innovative solutions to real-world software problem statements.",
        link: REGISTRATION_LINKS.hireathonSoftware,
        open: true,
      },
      {
        id: "hireathonHardware",
        title: "Hardware + Software Challenge",
        description:
          "Develop integrated solutions combining hardware and software.",
        link: REGISTRATION_LINKS.hireathonHardware,
        open: true,
      },
    ],
  },
  {
    id: "project-expo",
    number: "02",
    title: "Project Expo",
    description:
      "Showcase innovative products, prototypes and student projects.",
    icon: Lightbulb,
    events: [
      {
        id: "startupExpo",
        title: "Startup and Product Exhibition",
        description:
          "An opportunity for startups to exhibit their products, prototypes and innovative solutions.",
        link: REGISTRATION_LINKS.startupExpo,
        open: false,
      },
      {
        id: "studentExpo",
        title: "Student Innovation Exhibition",
        description:
          "For school and college students presenting projects under the IoT and Robotics categories. Theme: Make It Simple.",
        link: REGISTRATION_LINKS.studentExpo,
        open: false,
      },
    ],
  },
  {
    id: "robotics",
    number: "03",
    title: "Robotics Competitions",
    description:
      "Put your robotics and engineering skills to the test through exciting technical competitions.",
    icon: Bot,
    events: [
      {
        id: "robowar8kg",
        title: "8 kg RoboWar",
        description: "Robotics combat competition.",
        link: REGISTRATION_LINKS.robowar8kg,
        open: false,
      },
      {
        id: "robowar1kg",
        title: "1 kg RoboWar with Weapons",
        description: "Lightweight RoboWar competition with weapons.",
        link: REGISTRATION_LINKS.robowar1kg,
        open: false,
      },
      {
        id: "lineFollower",
        title: "Line Follower",
        description:
          "Robots navigate a predefined track by following a line.",
        link: REGISTRATION_LINKS.lineFollower,
        open: false,
      },
      {
        id: "roboSoccer",
        title: "RoboSoccer",
        description: "A robotics competition based on soccer.",
        link: REGISTRATION_LINKS.roboSoccer,
        open: false,
      },
    ],
  },
];

export default function Register() {
  return (
    <main className="min-h-screen page-atmosphere px-4 pb-24 pt-36">
      <div className="container-max">

        {/* Page heading */}
        <Reveal variant="blur">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
              PARTICIPANT REGISTRATION
            </p>

            <h1 className="font-display text-4xl font-bold md:text-6xl">
              Choose Your <span className="text-kroc-pink">Event.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/60">
              Be part of TKMCE Kerala RoboCup '27. Explore the events,
              choose your challenge and register through our registration
              partner.
            </p>
          </div>
        </Reveal>

        {/* Registration status */}
        <Reveal variant="scale">
          <div className="mb-14 flex flex-col gap-3 rounded-2xl border border-kroc-pink/20 bg-kroc-magenta/20 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />
                <span className="relative h-3 w-3 rounded-full bg-green-400" />
              </span>

              <div>
                <p className="font-bold">Registrations are now open!</p>
                <p className="mt-1 text-sm text-white/50">
                  Hireathon registration is currently available.
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-xs font-bold tracking-wider text-green-400">
              HIREATHON OPEN
            </span>
          </div>
        </Reveal>

        {/* Event groups */}
        <div className="space-y-16">
          {eventGroups.map((group, groupIndex) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.id}
                variant="up"
                delay={groupIndex * 100}
              >
                <section id={group.id} className="scroll-mt-28">

                  {/* Group heading */}
                  <div className="mb-7 flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-kroc-pink/20 bg-kroc-pink/10 text-kroc-pink">
                      <Icon size={27} />
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                        EVENT CATEGORY {group.number}
                      </p>

                      <h2 className="font-display text-2xl font-bold md:text-3xl">
                        {group.title}
                      </h2>

                      <p className="mt-2 max-w-2xl text-sm leading-7 text-white/50">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  {/* Individual events */}
                  <div className="grid gap-5 md:grid-cols-2">
                    {group.events.map((event, eventIndex) => (
                      <Reveal
                        key={event.id}
                        variant="scale"
                        delay={eventIndex * 80}
                      >
                        <article className="motion-card glass-effect flex h-full flex-col rounded-2xl border border-white/10 p-6 transition hover:border-kroc-pink/30 md:p-7">

                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider ${
                                event.open
                                  ? "border border-green-400/30 bg-green-400/10 text-green-400"
                                  : "border border-white/10 bg-white/5 text-white/40"
                              }`}
                            >
                              {event.open ? "REGISTRATION OPEN" : "COMING SOON"}
                            </span>

                            {event.open && (
                              <span className="flex items-center gap-1.5 text-xs text-green-400">
                                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                                Available
                              </span>
                            )}
                          </div>

                          <h3 className="mt-6 font-display text-xl font-bold">
                            {event.title}
                          </h3>

                          <p className="mt-3 flex-1 text-sm leading-7 text-white/55">
                            {event.description}
                          </p>

                          {event.open ? (
                            <a
                              href={event.link || undefined}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-disabled={!event.link}
                              onClick={(e) => {
                                if (!event.link) e.preventDefault();
                              }}
                              className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                                event.link
                                  ? "bg-gradient-to-r from-kroc-pink to-kroc-orange text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-kroc-pink/20"
                                  : "cursor-not-allowed bg-white/10 text-white/40"
                              }`}
                            >
                              {event.link ? "Register Now" : "Registration Link Pending"}
                              <ExternalLink size={16} />
                            </a>
                          ) : (
                            <div className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-sm font-semibold text-white/35">
                              <Clock size={16} />
                              Registration Opening Soon
                            </div>
                          )}

                        </article>
                      </Reveal>
                    ))}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom note */}
        <Reveal variant="up">
          <div className="mt-20 rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 text-center md:p-10">
            <h2 className="font-display text-2xl font-bold">
              Ready to be part of <span className="text-kroc-pink">K-ROC '27?</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/55">
              Stay connected with C-ROB for updates on upcoming registrations,
              announcements and event information.
            </p>
          </div>
        </Reveal>

      </div>
    </main>
  );
}
