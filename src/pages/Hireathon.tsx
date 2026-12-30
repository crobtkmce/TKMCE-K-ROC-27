
import {
  Code2,
  Cpu,
  Users,
  Building2,
  Clock3,
  Trophy,
  Award,
  BriefcaseBusiness,
  ClipboardCheck,
  Lightbulb,
  Target,
  UserRoundCheck,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const challengeTracks = [
  {
    number: "01",
    title: "Software Challenge",
    icon: Code2,
    description:
      "Solve industry-driven software problems through programming, application development and innovative software solutions.",
    points: [
      "Software development and programming",
      "Problem analysis and solution design",
      "Implementation of practical software solutions",
    ],
  },
  {
    number: "02",
    title: "Hardware + Software Challenge",
    icon: Cpu,
    description:
      "Develop integrated solutions combining hardware and software to address practical engineering and operational challenges.",
    points: [
      "Hardware and software integration",
      "Prototyping and implementation",
      "Practical engineering problem-solving",
    ],
  },
];

const evaluationLevels = [
  {
    title: "Team-Level Assessment",
    icon: Users,
    description:
      "The overall performance of each team is assessed based on the quality and effectiveness of its developed solution.",
    criteria: [
      "Quality of the developed solution",
      "Functionality and effectiveness",
      "Innovation and originality",
      "How successfully the solution addresses the assigned problem statement",
    ],
  },
  {
    title: "Individual-Level Assessment",
    icon: UserRoundCheck,
    description:
      "Every participant is evaluated independently to recognize individual technical ability and contribution.",
    criteria: [
      "Technical contribution",
      "Involvement throughout the challenge",
      "Individual problem-solving capabilities",
    ],
  },
];

function Hireathon() {
  return (
    <main className="min-h-screen page-atmosphere pt-20">
      {/* Hero */}
      <section className="section-padding pb-14">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/60 via-kroc-magenta/20 to-kroc-orange/10 p-7 md:p-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-kroc-pink/10 blur-3xl" />

              <div className="relative z-10 max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-kroc-orange/30 bg-kroc-orange/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                  <span className="h-2 w-2 rounded-full bg-kroc-orange" />
                  FLAGSHIP INDUSTRY CHALLENGE
                </span>

                <h1 className="mt-8 font-display text-5xl font-bold md:text-7xl">
                  Hirea<span className="text-kroc-pink">thon</span>
                </h1>

                <p className="mt-5 font-display text-xl font-semibold text-white/85 md:text-2xl">
                  The 24-Hour Industry-Driven Challenge
                </p>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
                  Bridging academic talent with real-world industry
                  requirements. Work on actual problem statements from
                  participating companies, develop practical solutions and
                  demonstrate your technical capabilities.
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#challenge" className="btn-primary">
                    Explore the Challenge
                  </a>
                  <a href="/register" className="btn-secondary">
                    Registration Information
                  </a>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-0 right-0 hidden p-10 opacity-10 md:block">
                <Code2 size={230} strokeWidth={0.7} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key information */}
      <section className="container-max pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Clock3,
              value: "24 Hours",
              label: "Continuous Challenge",
            },
            {
              icon: Users,
              value: "4 Members",
              label: "Maximum Team Size",
            },
            {
              icon: Trophy,
              value: "20 Teams",
              label: "Maximum Selected Teams",
            },
            {
              icon: Building2,
              value: "5+ Companies",
              label: "Target Industry Participation",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.label} variant="up" delay={index * 80}>
                <div className="motion-card glass-effect h-full rounded-2xl border border-white/10 p-6">
                  <Icon className="mb-5 h-7 w-7 text-kroc-orange" />
                  <p className="font-display text-2xl font-bold text-kroc-pink">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm text-white/50">{item.label}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* About the challenge */}
      <section id="challenge" className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="left">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                  BEYOND THE CLASSROOM
                </p>
                <h2 className="font-display text-3xl font-bold md:text-5xl">
                  Where Industry Meets{" "}
                  <span className="text-kroc-pink">Innovation.</span>
                </h2>
                <p className="mt-6 leading-8 text-white/60">
                  Hireathon is the flagship activity of K-ROC '27. It connects
                  student talent with industry through real-world
                  problem-solving challenges contributed by participating
                  companies.
                </p>
                <p className="mt-5 leading-8 text-white/60">
                  Participants get the opportunity to apply their knowledge,
                  demonstrate innovation and develop practical solutions to
                  technical and operational problems.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-2xl border border-kroc-pink/20 bg-kroc-pink/5 p-6">
                  <Target className="mb-4 h-8 w-8 text-kroc-pink" />
                  <h3 className="font-display text-xl font-bold">
                    Real-World Problem Statements
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/55">
                    Challenges are contributed by participating companies
                    based on their technical and operational requirements.
                  </p>
                </div>

                <div className="rounded-2xl border border-kroc-orange/20 bg-kroc-orange/5 p-6">
                  <Lightbulb className="mb-4 h-8 w-8 text-kroc-orange" />
                  <h3 className="font-display text-xl font-bold">
                    Practical Innovation
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/55">
                    Teams work towards developing functional and effective
                    solutions within the challenge period.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Challenge tracks */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                CHOOSE YOUR CHALLENGE
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                Challenge <span className="text-kroc-pink">Tracks</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/55">
                Participating companies will contribute problem statements
                across two broad technical domains.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {challengeTracks.map((track, index) => {
              const Icon = track.icon;

              return (
                <Reveal key={track.number} variant="up" delay={index * 120}>
                  <article className="motion-card glass-effect h-full rounded-3xl border border-white/10 p-8">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                        <Icon size={28} />
                      </div>
                      <span className="font-display text-4xl font-bold text-white/10">
                        {track.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-2xl font-bold">
                      {track.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/60">
                      {track.description}
                    </p>

                    <ul className="mt-7 space-y-3">
                      {track.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm text-white/65"
                        >
                          <span className="mt-1 text-kroc-orange">✦</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration and selection */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="left">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                  PARTICIPATION
                </p>
                <h2 className="font-display text-3xl font-bold md:text-5xl">
                  Team Registration{" "}
                  <span className="text-kroc-pink">& Selection</span>
                </h2>
                <p className="mt-6 leading-8 text-white/60">
                  Students from across Kerala can participate in Hireathon by
                  registering as a team. A preliminary screening process will
                  be conducted to select teams for the final challenge.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                  <Users className="h-7 w-7 shrink-0 text-kroc-orange" />
                  <div>
                    <h3 className="font-bold">Team Size</h3>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      Each team can have a maximum of four members.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                  <ClipboardCheck className="h-7 w-7 shrink-0 text-kroc-orange" />
                  <div>
                    <h3 className="font-bold">Preliminary Screening</h3>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      Teams will undergo a preliminary screening process.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                  <Trophy className="h-7 w-7 shrink-0 text-kroc-orange" />
                  <div>
                    <h3 className="font-bold">Final Selection</h3>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      A maximum of 20 teams will be selected for the final
                      challenge.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 24-hour timeline */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                THE 24-HOUR SPRINT
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                From Challenge to{" "}
                <span className="text-kroc-pink">Solution.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">
                Selected teams work continuously on their assigned industry
                problem statements from Saturday afternoon to Sunday afternoon.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto max-w-3xl">
            {[
              {
                time: "Saturday · 01:30 PM",
                title: "Challenge Begins",
                description:
                  "The 24-hour hardware and software challenge commences. Teams begin working on their assigned problem statements.",
              },
              {
                time: "During the Challenge",
                title: "Development Sprint",
                description:
                  "Teams analyse the problem, develop their proposed solutions and demonstrate their individual technical contributions.",
              },
              {
                time: "Sunday · 01:30 PM",
                title: "Submission Freeze",
                description:
                  "The 24-hour challenge concludes and submissions are frozen for the final evaluation.",
              },
              {
                time: "Sunday · 02:30 PM – 05:30 PM",
                title: "Final Evaluation",
                description:
                  "Company judges evaluate team solutions and individual contributions through the final presentation and assessment process.",
              },
              {
                time: "Sunday · 06:00 PM",
                title: "Results & Recognition",
                description:
                  "The Hireathon results are announced, followed by the closing prize distribution and recognition.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} variant="left" delay={index * 70}>
                <div className="relative flex gap-5 pb-9 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-kroc-pink/30 bg-kroc-pink/10 font-display font-bold text-kroc-pink">
                      {index + 1}
                    </div>
                    {index !== 4 && (
                      <div className="mt-2 h-full min-h-12 w-px bg-gradient-to-b from-kroc-pink/50 to-white/5" />
                    )}
                  </div>

                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                    <p className="text-xs font-bold tracking-wider text-kroc-orange">
                      {item.time}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Evaluation */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                PERFORMANCE MATTERS
              </p>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                Dual-Level <span className="text-kroc-pink">Evaluation</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/55">
                Hireathon recognizes both the collective achievements of teams
                and the individual contributions of every participant.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {evaluationLevels.map((level, index) => {
              const Icon = level.icon;

              return (
                <Reveal key={level.title} variant="up" delay={index * 100}>
                  <article className="glass-effect h-full rounded-3xl border border-white/10 p-8">
                    <Icon className="mb-6 h-9 w-9 text-kroc-orange" />
                    <h3 className="font-display text-2xl font-bold">
                      {level.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/55">
                      {level.description}
                    </p>

                    <ul className="mt-7 space-y-4">
                      {level.criteria.map((criterion) => (
                        <li
                          key={criterion}
                          className="flex gap-3 text-sm leading-6 text-white/70"
                        >
                          <span className="text-kroc-pink">✦</span>
                          {criterion}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry engagement */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="scale">
            <div className="rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 md:p-12">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div>
                  <BriefcaseBusiness className="mb-6 h-10 w-10 text-kroc-orange" />
                  <p className="mb-3 text-xs font-bold tracking-[0.25em] text-kroc-pink">
                    INDUSTRY ENGAGEMENT
                  </p>
                  <h2 className="font-display text-3xl font-bold md:text-4xl">
                    Skills That Meet{" "}
                    <span className="text-kroc-pink">Industry.</span>
                  </h2>
                  <p className="mt-5 leading-8 text-white/65">
                    Participating companies are encouraged to oversee the
                    challenge and take part in the evaluation process. This
                    allows them to observe participants' technical abilities
                    and contributions directly.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
                    <Building2 className="mb-3 h-6 w-6 text-kroc-orange" />
                    <h3 className="font-bold">Direct Industry Interaction</h3>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      Company involvement in challenge oversight and
                      evaluation.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/10 p-5">
                    <Target className="mb-3 h-6 w-6 text-kroc-orange" />
                    <h3 className="font-bold">Potential Career Opportunities</h3>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      Individual rankings help recruiters identify promising
                      candidates for potential internships and future
                      employment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Recognition */}
      <section className="container-max pb-24">
        <Reveal variant="up">
          <div className="rounded-3xl border border-white/10 bg-white/[0.035] p-8 text-center md:p-12">
            <Award className="mx-auto mb-5 h-10 w-10 text-kroc-orange" />
            <h2 className="font-display text-3xl font-bold">
              Recognition for Every{" "}
              <span className="text-kroc-pink">Contribution.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/55">
              Every participating team and individual student will receive a
              certificate recognizing their evaluated performance and
              respective ranking. Separate team and individual rankings
              acknowledge both collective achievements and personal
              contributions.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

export default Hireathon;