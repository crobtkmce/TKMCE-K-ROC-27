
import { Building2, Bot, Lightbulb, Users, Handshake, Trophy } from "lucide-react";
import ObjectivesSection from "./ObjectivesSection";

const highlights = [
  {
    icon: Users,
    title: "A Collaborative Community",
    description:
      "Bringing together students, technology enthusiasts, startups, and industry partners.",
  },
  {
    icon: Handshake,
    title: "Industry Interaction",
    description:
      "Encouraging academia–industry interaction through company challenges, expos, demonstrations, and workshops.",
  },
  {
    icon: Trophy,
    title: "Innovation in Action",
    description:
      "Connecting student teams with real-world industry problem statements through the Hireathon.",
  },
];

export default function AboutSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-max relative z-10">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-kroc-pink">
            The people behind the event
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            About <span className="text-kroc-pink">Us</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-effect rounded-3xl p-7 md:p-9">
            <div className="mb-5 flex items-center gap-3">
              <Building2 className="h-7 w-7 text-kroc-orange" />
              <h3 className="font-display text-2xl font-bold">About TKMCE</h3>
            </div>
            <p className="leading-8 text-white/75">
              TKM College of Engineering (TKMCE), recognized as the oldest
              engineering college in the private sector in Kerala, was
              established in 1958. Founded by the visionary reformer,
              philanthropist, and businessman Janab Thangal Kunju Musaliar
              under the TKM College Trust, the institution is located in the
              Kollam district of Kerala.
            </p>
            <p className="mt-4 leading-8 text-white/75">
              As a torchbearer for social and technological transformation,
              TKMCE has produced thousands of brilliant engineers over six
              decades who serve as global stalwarts. What began with 120
              students in three streams has evolved into a premier institution
              with the highest annual student intake among peer-level colleges
              in the state.
            </p>
          </article>

          <article className="glass-effect rounded-3xl p-7 md:p-9">
            <div className="mb-5 flex items-center gap-3">
              <Bot className="h-7 w-7 text-kroc-orange" />
              <h3 className="font-display text-2xl font-bold">About C-ROB</h3>
            </div>
            <p className="leading-8 text-white/75">
              C-ROB is the Centre for Robotics, an initiative of E-Yantra,
              IIT Bombay. It is a student-driven robotics community at TKM
              College of Engineering, Kollam, designed to bring together
              aspiring engineers and technology enthusiasts passionate about
              robotics and automation.
            </p>
            <p className="mt-4 leading-8 text-white/75">
              C-ROB acts as an ecosystem for hands-on projects,
              interdisciplinary collaboration, workshops, competitions, and
              research.
            </p>
          </article>
        </div>

        <div className="mt-8 rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/50 to-kroc-orange/10 p-7 md:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <Lightbulb className="mx-auto mb-5 h-9 w-9 text-kroc-orange" />
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-kroc-pink">
              TKMCE Kerala RoboCup '27
            </p>
            <h3 className="font-display text-3xl font-bold md:text-4xl">
              Beyond Competition:
              <span className="block text-kroc-pink">
                An Ecosystem of Innovation
              </span>
            </h3>
            <p className="mt-5 leading-8 text-white/75">
              K-ROC '27 is a robotics and emerging technology festival hosted
              by C-ROB at TKM College of Engineering, Kollam. It brings
              together students, tech enthusiasts, startups, and industry
              partners to demonstrate robotics capabilities and solve
              practical problems.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <Icon className="mb-4 h-7 w-7 text-kroc-orange" />
                  <h4 className="mb-2 font-display text-lg font-bold">
                    {item.title}
                  </h4>
                  <p className="text-sm leading-7 text-white/65">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full border border-kroc-pink/20" />
      <div className="pointer-events-none absolute -right-28 bottom-10 h-80 w-80 rounded-full border border-kroc-orange/20" />
    </section>
  );
}
