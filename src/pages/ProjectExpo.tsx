
import {
  Rocket,
  Lightbulb,
  GraduationCap,
  School,
  Cpu,
  FileText,
  Presentation,
  ClipboardCheck,
  Users,
  Target,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import Reveal from "../components/ui/Reveal";

const schoolGuidelines = [
  {
    title: "Originality",
    description:
      "Projects must be self-designed prototypes, created entirely by the participating team or individual. Pre-assembled kits and commercially available solutions will not be considered.",
  },
  {
    title: "Innovation and Creativity",
    description:
      "Projects should demonstrate a creative approach to solving real-world problems or advancing technology.",
  },
  {
    title: "Project Documentation",
    description:
      "Each team or individual must submit a comprehensive project report.",
  },
  {
    title: "Live Demonstration",
    description:
      "Participants must be prepared to demonstrate their working prototype and explain its operation and real-world application.",
  },
  {
    title: "Team Contribution",
    description:
      "Every participant should actively contribute to the design, development and presentation of the project.",
  },
];

const collegeGuidelines = [
  {
    title: "Functional Prototype",
    description:
      "Participants must present a working prototype. Assembled kits will not be considered.",
  },
  {
    title: "Project Documentation",
    description:
      "Submit a comprehensive document explaining the project's objectives, design and implementation.",
  },
  {
    title: "Innovation",
    description:
      "Clearly highlight the innovative aspects and engineering contribution of the project.",
  },
  {
    title: "Project Presentation",
    description:
      "Be prepared to deliver a five-minute presentation explaining the prototype and its features.",
  },
  {
    title: "Engineering Creativity",
    description:
      "Projects should demonstrate unique engineering solutions and concepts.",
  },
];

const evaluationCriteria = [
  {
    icon: Lightbulb,
    title: "Innovation and Creativity",
    description:
      "Original thinking, uniqueness and creative approaches to problem-solving.",
  },
  {
    icon: Target,
    title: "Practicality and Relevance",
    description:
      "The project's usefulness and its connection to real-world problems.",
  },
  {
    icon: Cpu,
    title: "Technical Implementation",
    description:
      "The engineering design, functionality and implementation of the solution.",
  },
  {
    icon: Presentation,
    title: "Presentation and Clarity",
    description:
      "How effectively participants explain their project and demonstrate its capabilities.",
  },
  {
    icon: FileText,
    title: "Documentation Quality",
    description:
      "The completeness and clarity of the submitted project report and supporting documentation.",
  },
];

function ProjectExpo() {
  return (
    <main className="min-h-screen page-atmosphere pt-20">
      {/* Hero */}
      <section className="section-padding pb-14">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/50 via-kroc-magenta/20 to-kroc-orange/10 p-7 md:p-14">
              <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-kroc-orange/10 blur-3xl" />

              <div className="relative z-10 max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-kroc-orange/30 bg-kroc-orange/10 px-4 py-2 text-xs font-bold tracking-[0.2em] text-kroc-orange">
                  <Sparkles size={14} />
                  IDEAS INTO REALITY
                </span>

                <h1 className="mt-8 font-display text-5xl font-bold md:text-7xl">
                  Project <span className="text-kroc-pink">Expo</span>
                </h1>

                <p className="mt-5 font-display text-xl font-semibold text-white/85 md:text-2xl">
                  Showcasing Innovation from Classrooms to Startups.
                </p>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
                  K-ROC '27 provides dedicated exhibition platforms for
                  emerging startups and aspiring student innovators to
                  present their ideas, prototypes and technological
                  breakthroughs to a wider audience.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a href="#student-expo" className="btn-primary">
                    Student Exhibition
                  </a>
                  <a href="#startup-expo" className="btn-secondary">
                    Startup Exhibition
                  </a>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-0 right-0 hidden p-10 opacity-10 md:block">
                <Rocket size={230} strokeWidth={0.7} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Overview */}
      <section className="container-max pb-20">
        <Reveal variant="up">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="motion-card glass-effect rounded-2xl border border-white/10 p-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-orange/10 text-kroc-orange">
                <Rocket size={28} />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] text-kroc-orange">
                EXHIBITION 01
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">
                Startup and Product Exhibition
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/55">
                A platform for startups to exhibit their products,
                prototypes and innovative solutions and interact with
                the wider startup ecosystem.
              </p>
              <a
                href="#startup-expo"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-kroc-pink hover:text-kroc-orange"
              >
                Explore Exhibition <ExternalLink size={15} />
              </a>
            </div>

            <div className="motion-card glass-effect rounded-2xl border border-white/10 p-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                <Lightbulb size={28} />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] text-kroc-pink">
                EXHIBITION 02
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold">
                Student Innovation Exhibition
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/55">
                An exhibition exclusively for school and college
                students to demonstrate their projects and prototypes
                before an evaluation panel.
              </p>
              <a
                href="#student-expo"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-kroc-pink hover:text-kroc-orange"
              >
                Explore Exhibition <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Startup and Product Exhibition */}
      <section
        id="startup-expo"
        className="section-padding scroll-mt-24 bg-white/[0.025]"
      >
        <div className="container-max">
          <Reveal variant="left">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-orange">
                  EXHIBITION 01
                </p>

                <h2 className="font-display text-3xl font-bold md:text-5xl">
                  Startup and{" "}
                  <span className="text-kroc-pink">Product Exhibition</span>
                </h2>

                <p className="mt-6 leading-8 text-white/60">
                  A dedicated exhibition platform for startups from
                  across Kerala to showcase their products, prototypes
                  and innovative solutions.
                </p>

                <p className="mt-5 leading-8 text-white/60">
                  The exhibition also creates opportunities for direct
                  interaction with potential investors and representatives
                  from the startup ecosystem.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full border border-kroc-orange/20 bg-kroc-orange/10 px-4 py-2 text-xs font-semibold text-kroc-orange">
                    Startups
                  </span>
                  <span className="rounded-full border border-kroc-pink/20 bg-kroc-pink/10 px-4 py-2 text-xs font-semibold text-kroc-pink">
                    Product Showcase
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/60">
                    Prototypes
                  </span>
                </div>
              </div>

              <div className="grid gap-4">
                {[
                  {
                    icon: Rocket,
                    title: "Showcase Products",
                    description:
                      "Present products, prototypes and innovative solutions to visitors.",
                  },
                  {
                    icon: Users,
                    title: "Connect with the Ecosystem",
                    description:
                      "Interact with potential investors and startup ecosystem representatives.",
                  },
                  {
                    icon: Lightbulb,
                    title: "Explore Opportunities",
                    description:
                      "Create visibility for innovative ideas and entrepreneurial ventures.",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Reveal key={item.title} variant="right" delay={index * 90}>
                      <div className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                        <Icon className="h-7 w-7 shrink-0 text-kroc-orange" />
                        <div>
                          <h3 className="font-bold">{item.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-white/55">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Student Innovation Exhibition */}
      <section
        id="student-expo"
        className="section-padding scroll-mt-24"
      >
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                EXHIBITION 02
              </p>
              <h2 className="font-display text-3xl font-bold md:text-5xl">
                Student Innovation{" "}
                <span className="text-kroc-pink">Exhibition</span>
              </h2>

              <div className="mx-auto mt-7 inline-flex items-center gap-3 rounded-2xl border border-kroc-orange/30 bg-kroc-orange/10 px-6 py-4">
                <Lightbulb className="h-6 w-6 text-kroc-orange" />
                <div className="text-left">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-kroc-orange">
                    OFFICIAL THEME
                  </p>
                  <p className="font-display text-xl font-bold">
                    Make It Simple
                  </p>
                </div>
              </div>

              <p className="mx-auto mt-7 max-w-3xl leading-8 text-white/60">
                Identify an engineering problem or a task, whether
                manual or autonomous, and develop a solution that makes
                it easier. The solution can be robotics-based or
                IoT-based.
              </p>
            </div>
          </Reveal>

          {/* Categories */}
          <div className="mb-16 grid gap-6 lg:grid-cols-2">
            <Reveal variant="left">
              <article className="glass-effect h-full rounded-3xl border border-white/10 p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-orange/10 text-kroc-orange">
                  <School size={28} />
                </div>

                <p className="text-xs font-bold tracking-[0.2em] text-kroc-orange">
                  CATEGORY 01
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  School Students
                </h3>
                <p className="mt-5 leading-8 text-white/60">
                  Take your first steps into the fascinating world of
                  robotics and automation. Showcase imaginative ideas
                  through basic models and creative concepts that
                  demonstrate problem-solving.
                </p>
                <div className="mt-7 rounded-2xl bg-white/[0.035] p-5">
                  <h4 className="font-bold">What to showcase</h4>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    Self-designed prototypes, basic models and creative
                    concepts with a clear practical application.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal variant="right" delay={120}>
              <article className="glass-effect h-full rounded-3xl border border-white/10 p-8">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-kroc-pink/10 text-kroc-pink">
                  <GraduationCap size={28} />
                </div>

                <p className="text-xs font-bold tracking-[0.2em] text-kroc-pink">
                  CATEGORY 02
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  College Students
                </h3>
                <p className="mt-5 leading-8 text-white/60">
                  Explore advanced robotics and automation challenges.
                  Present engineering designs and innovative solutions
                  developed to address real-world problems.
                </p>
                <div className="mt-7 rounded-2xl bg-white/[0.035] p-5">
                  <h4 className="font-bold">What to showcase</h4>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    Working prototypes, advanced robotics designs and
                    practical engineering solutions.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Guidelines */}
          <Reveal variant="blur">
            <div className="mb-10">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                BEFORE YOU PARTICIPATE
              </p>
              <h3 className="font-display text-3xl font-bold md:text-4xl">
                Participation <span className="text-kroc-pink">Guidelines</span>
              </h3>
              <p className="mt-4 max-w-2xl leading-7 text-white/55">
                Review the requirements for your respective category
                before preparing and presenting your project.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "School Student Guidelines",
                icon: School,
                guidelines: schoolGuidelines,
              },
              {
                title: "College Student Guidelines",
                icon: GraduationCap,
                guidelines: collegeGuidelines,
              },
            ].map((category, index) => {
              const Icon = category.icon;

              return (
                <Reveal key={category.title} variant="up" delay={index * 100}>
                  <article className="glass-effect h-full rounded-3xl border border-white/10 p-7">
                    <div className="mb-7 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-kroc-pink/10 text-kroc-pink">
                        <Icon size={25} />
                      </div>
                      <h3 className="font-display text-xl font-bold">
                        {category.title}
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {category.guidelines.map((guideline, i) => (
                        <div key={guideline.title} className="flex gap-4">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-xs font-bold text-kroc-orange">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h4 className="text-sm font-bold">
                              {guideline.title}
                            </h4>
                            <p className="mt-2 text-sm leading-7 text-white/55">
                              {guideline.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Evaluation */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="blur">
            <div className="mb-12 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                HOW PROJECTS ARE ASSESSED
              </p>
              <h2 className="font-display text-3xl font-bold md:text-5xl">
                Evaluation <span className="text-kroc-pink">Criteria</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/55">
                Projects will be assessed by an evaluation panel. Winners
                will be selected separately for the school and college
                student categories.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {evaluationCriteria.map((criterion, index) => {
              const Icon = criterion.icon;

              return (
                <Reveal key={criterion.title} variant="up" delay={index * 70}>
                  <article className="motion-card glass-effect h-full rounded-2xl border border-white/10 p-6">
                    <Icon className="mb-5 h-8 w-8 text-kroc-orange" />
                    <h3 className="font-display text-lg font-bold">
                      {criterion.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {criterion.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-max py-20">
        <Reveal variant="scale">
          <div className="rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 text-center md:p-12">
            <ClipboardCheck className="mx-auto mb-5 h-10 w-10 text-kroc-orange" />

            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Have an Idea Worth{" "}
              <span className="text-kroc-pink">Showcasing?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/60">
              Bring your ideas, prototypes and innovations to K-ROC '27
              and showcase what you can create.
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

export default ProjectExpo;
