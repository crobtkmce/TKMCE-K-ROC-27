
import {
  Bot,
  Cpu,
  Trophy,
  ShieldCheck,
  Ruler,
  Clock,
  Flag,
  Gauge,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const competitions = [
  {
    id: "robowar-8kg",
    number: "01",
    title: "8 kg RoboWar",
    subtitle: "Day 1 · Morning",
    description:
      "Design and build a combat robot capable of competing in an arena while meeting the specified technical and safety requirements.",
    icon: Bot,
    specs: [
      ["Maximum weight", "8 kg, including onboard battery"],
      ["Maximum dimensions", "350 × 350 × 350 mm (10% tolerance)"],
      ["Maximum voltage", "24V DC"],
      ["Control", "Wired or wireless remote control"],
      ["Wired cable length", "Minimum 4 metres"],
      ["Construction", "Self-built robots only"],
      ["Arena size", "8 ft × 8 ft"],
    ],
    rules: [
      "Wheels, tracks and legs are permitted. Jumping, hopping and flying are prohibited.",
      "Flippers, lifting devices and wedges are permitted.",
      "Blades, cutters, saws and other cutting mechanisms are prohibited.",
      "Tesla coils, Van de Graaff generators and stun guns are prohibited.",
      "Suction cups, sticky treads, glue and anchoring devices are prohibited.",
      "Inflammable liquids, gases and explosives are prohibited.",
      "LEGO parts and commercial ready-made robot kits are not permitted.",
    ],
    match: [
      "Each match consists of two rounds of 2 minutes each.",
      "A 1–2 minute break is provided between rounds.",
      "Each team is allowed one timeout of 1 minute per match.",
      "Mandatory technical inspection and safety clearance are required before competition.",
    ],
    scoring: [
      ["Flip opponent", "+15 points"],
      ["Push opponent out of arena", "+10 points"],
      ["Immobilize opponent", "+5 points"],
      ["Timeout overrun", "Penalty applies"],
      ["Safety violations", "Immediate disqualification"],
    ],
    notes: [
      "A knockout occurs when the opponent remains immobilized for 10 seconds or more.",
      "If no knockout occurs, the winner is decided by cumulative points.",
      "Major rule violations can result in disqualification.",
      "Teams must provide an accessible emergency power-off mechanism.",
    ],
  },
  {
    id: "line-follower",
    number: "02",
    title: "Line Follower",
    subtitle: "Day 1 · Morning",
    description:
      "Build an autonomous robot that follows a challenging track while navigating turns, intersections, loops and dead ends as efficiently as possible.",
    icon: Cpu,
    specs: [
      ["Maximum dimensions", "25 × 25 × 25 cm at start"],
      ["Power supply", "Onboard power supply"],
      ["Maximum voltage", "12V"],
      ["Control", "Fully autonomous"],
      ["Track line", "25 mm black line on a light background"],
      ["Construction", "Self-built robot; ready-made kits prohibited"],
    ],
    rules: [
      "No remote, wired or wireless assistance is permitted during a run.",
      "The official track will be revealed 30 minutes before the event for visual inspection and strategy.",
      "No trials or live practice are permitted on the official track.",
      "Three official runs will be conducted across separate rounds.",
      "Each run has a maximum duration of 5 minutes.",
      "Human intervention after the run starts is prohibited.",
      "A robot leaving the track boundary may be manually repositioned, with a time penalty.",
      "A task may be skipped only after three failed attempts, with a penalty.",
    ],
    match: [
      "The track includes six sequential checkpoints.",
      "CP1 – Straight Line",
      "CP2 – Curves",
      "CP3 – Acute Angle",
      "CP4 – T-Intersection",
      "CP5 – Loop",
      "CP6 – Dead End",
    ],
    scoring: [
      ["Hand touch or replacement", "+5 seconds per touch"],
      ["Skipping a task after three failures", "+20 seconds per skip"],
      ["Winning criterion", "Lowest total time"],
    ],
    notes: [
      "The best of the three official runs determines the result.",
      "Evaluation considers accuracy, turn precision, intersection navigation, smoothness and stability.",
      "Unsafe robots or robots that damage the arena may be disqualified.",
      "Judges' decisions regarding navigation and rule violations are final.",
    ],
  },
  {
    id: "robowar-1kg",
    number: "03",
    title: "1 kg RoboWar with Weapons",
    subtitle: "Day 1 · Afternoon",
    description:
      "A lightweight robot combat competition featuring controlled expansion, weapon systems and knockout-based match progression.",
    icon: ShieldCheck,
    specs: [
      ["Maximum weight", "1000 g"],
      ["Arena door clearance", "60 × 60 cm"],
      ["Arena size", "180 × 180 cm, fully enclosed"],
      ["Expansion", "Only after the match begins"],
      ["Expansion control", "Must be actively controlled remotely"],
    ],
    rules: [
      "Passive or spring-based expansion is not permitted.",
      "Weapons must not detach completely from the robot.",
      "Partial separation is permitted only with a tether of maximum 8 cm.",
      "Tethers must not be used for entanglement.",
      "Invisible-damage, fluid-based, glue, sticky-pad, string and net weapons are prohibited.",
      "Heat, flame, electrical shock, explosive, shattering, pneumatic, magnetic and inductive weapons are prohibited.",
      "Participants must follow all organizer instructions and safety requirements.",
      "Only the driver or authorized officials may retrieve robots after combat.",
      "Robots must be made safe and weapons deactivated before retrieval.",
    ],
    match: [
      "Each battle consists of two halves of 2.5 minutes each.",
      "A 30-second cool-off period is provided between halves.",
      "The top two teams from each group advance to the semi-finals.",
      "Semi-finals follow a knockout format.",
      "If a robot loses controlled movement, the team has 10 seconds to demonstrate restored control.",
      "Robots may hold or pin an opponent for a maximum of 5 seconds.",
      "A verbal warning is issued at 3 seconds.",
    ],
    scoring: [
      ["Aggression", "Judged when no knockout occurs"],
      ["Control", "Judged when no knockout occurs"],
      ["Damage", "Judged when no knockout occurs"],
      ["Exceeding weight", "Point deductions apply"],
      ["Exceeding dimensions", "Point deductions apply"],
    ],
    notes: [
      "Weight and dimensional violations attract penalties according to the official rulebook.",
      "Intentional actions to harm people or robots using tools, robots or objects result in immediate team disqualification.",
      "Judges' decisions are final.",
    ],
  },
  {
    id: "robosoccer",
    number: "04",
    title: "RoboSoccer",
    subtitle: "Day 1 · Afternoon",
    description:
      "Bring your robotic engineering and game strategy together in a competitive robot football challenge.",
    icon: Trophy,
    specs: [
      ["Maximum dimensions", "30 × 30 × 30 cm"],
      ["Dimensional tolerance", "5%"],
      ["Maximum weight", "5 kg"],
      ["Weight tolerance", "5%"],
      ["Power supply", "12V battery"],
      ["Control", "Wired or wireless"],
      ["Team size", "Maximum 5 members"],
    ],
    rules: [
      "The front projection of the robot must not completely trap the ball.",
      "A goal will not count if the opponent robot is pushed through the goalpost with the ball.",
      "The competition follows a knockout format.",
      "In case of a tie, the result is decided through a penalty shootout.",
      "The controller must remain behind the respective goalpost.",
      "Human interference, including touching the robot during the game, is prohibited.",
      "All robots must undergo inspection before the match.",
      "The match may be halted if robots encounter movement issues or unforeseen problems.",
    ],
    match: [
      "Match duration: 5 minutes, including a 1-minute interval.",
      "Each goal is worth 10 points.",
      "Both teams can use up to 30 seconds of cool-off time in each half.",
      "Exceeding the permitted cool-off time may result in negative points.",
    ],
    scoring: [
      ["Goal", "10 points"],
      ["Tie", "Penalty shootout"],
      ["Cool-off time violation", "Negative points may apply"],
    ],
    notes: [
      "The judge's decision is final.",
      "Teams are responsible for following inspection and competition requirements.",
      "The reset position in case of movement issues will be determined by the judges.",
    ],
  },
];

function InfoList({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: React.ElementType;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
      <div className="mb-5 flex items-center gap-3">
        <Icon className="h-5 w-5 text-kroc-orange" />
        <h4 className="font-display text-lg font-bold">{title}</h4>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex gap-3 text-sm leading-7 text-white/65"
          >
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-kroc-pink" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Robotics() {
  return (
    <main className="min-h-screen page-atmosphere pt-20">
      {/* Heading */}
      <section className="section-padding pb-12">
        <div className="container-max text-center">
          <Reveal variant="blur">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-kroc-pink">
              BUILD. COMPETE. CONQUER.
            </p>
            <h1 className="font-display text-4xl font-bold md:text-6xl">
              Robotics <span className="text-kroc-pink">Competitions</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/60">
              Four technical challenges. Countless opportunities to demonstrate
              your engineering skills. Explore the competition formats,
              specifications and regulations for K-ROC '27.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Competition navigation */}
      <section className="container-max pb-16">
        <Reveal variant="up">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {competitions.map((competition) => (
              <a
                key={competition.id}
                href={`#${competition.id}`}
                className="motion-card rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-kroc-pink/40"
              >
                <p className="text-xs font-bold tracking-widest text-kroc-orange">
                  COMPETITION {competition.number}
                </p>
                <h3 className="mt-3 font-display font-bold">
                  {competition.title}
                </h3>
                <p className="mt-2 text-xs text-white/40">
                  {competition.subtitle}
                </p>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Competition details */}
      <section className="container-max space-y-16 pb-24">
        {competitions.map((competition) => {
          const Icon = competition.icon;

          return (
            <Reveal key={competition.id} variant="up">
              <article
                id={competition.id}
                className="scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025]"
              >
                <div className="border-b border-white/10 bg-gradient-to-r from-kroc-magenta/30 to-transparent p-7 md:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-bold tracking-[0.2em] text-kroc-orange">
                      COMPETITION {competition.number}
                    </span>
                    <span className="rounded-full border border-kroc-pink/20 bg-kroc-pink/10 px-4 py-2 text-xs font-semibold text-kroc-pink">
                      {competition.subtitle}
                    </span>
                  </div>

                  <div className="mt-7 flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                      <Icon size={28} />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold md:text-4xl">
                        {competition.title}
                      </h2>
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
                        {competition.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-2">
                  {/* Specifications */}
                  <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
                    <div className="mb-5 flex items-center gap-3">
                      <Ruler className="h-5 w-5 text-kroc-orange" />
                      <h3 className="font-display text-lg font-bold">
                        Technical Specifications
                      </h3>
                    </div>
                    <div className="divide-y divide-white/10">
                      {competition.specs.map(([label, value]) => (
                        <div
                          key={label}
                          className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between"
                        >
                          <span className="text-sm text-white/45">
                            {label}
                          </span>
                          <span className="text-sm font-semibold text-white/85 sm:text-right">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Competition format */}
                  <InfoList
                    title="Match Format"
                    icon={Clock}
                    items={competition.match}
                  />

                  {/* Rules */}
                  <InfoList
                    title="Rules & Regulations"
                    icon={ShieldCheck}
                    items={competition.rules}
                  />

                  {/* Scoring */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                    <div className="mb-5 flex items-center gap-3">
                      <Gauge className="h-5 w-5 text-kroc-orange" />
                      <h4 className="font-display text-lg font-bold">
                        Scoring System
                      </h4>
                    </div>
                    <div className="space-y-3">
                      {competition.scoring.map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-start justify-between gap-4 rounded-xl bg-white/[0.035] p-3"
                        >
                          <span className="text-sm text-white/60">
                            {label}
                          </span>
                          <span className="text-right text-sm font-bold text-kroc-pink">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional notes */}
                  <div className="lg:col-span-2">
                    <InfoList
                      title="Important Notes & Safety"
                      icon={Flag}
                      items={competition.notes}
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 px-6 py-5 md:px-8">
                  <p className="text-xs leading-6 text-white/40">
                    Participants must comply with the official competition
                    regulations and instructions from the organizing committee.
                    Judges' decisions are final.
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </main>
  );
}

export default Robotics;