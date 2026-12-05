
import {
  Cpu,
  Handshake,
  Lightbulb,
  Rocket,
  Settings,
  Network,
} from "lucide-react";

const objectives = [
  {
    number: "01",
    icon: Cpu,
    title: "Promote Robotics and Emerging Technologies",
  },
  {
    number: "02",
    icon: Handshake,
    title: "Strengthen Industry Academia Collaboration",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Encourage Innovation and Problem-Solving",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Create Career and Entrepreneurship Opportunities",
  },
  {
    number: "05",
    icon: Settings,
    title: "Develop Technical Competence",
  },
  {
    number: "06",
    icon: Network,
    title: "Build a Statewide Technology Ecosystem",
  },
];

export default function ObjectivesSection() {
  return (
    <section className="relative overflow-hidden bg-kroc-light py-20 text-kroc-plum md:py-28">
      <div className="container-max relative z-10">
        <div className="mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-kroc-orange">
            Our Purpose
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Our Objectives
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-kroc-plum/70">
            Driving technological growth through robotics, collaboration,
            innovation, and opportunities for the next generation.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {objectives.map((objective) => {
            const Icon = objective.icon;

            return (
              <article
                key={objective.number}
                className="group relative flex min-h-48 flex-col justify-between rounded-3xl border-2 border-kroc-orange/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-kroc-orange/10"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-xl bg-kroc-orange/10 p-3 text-kroc-orange">
                    <Icon size={23} />
                  </div>
                  <span className="font-display text-2xl text-kroc-plum/50">
                    {objective.number}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-xl font-bold leading-snug">
                  {objective.title}
                </h3>
              </article>
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-kroc-pink/30" />
      <div className="pointer-events-none absolute -left-28 bottom-0 h-72 w-72 rounded-full border border-kroc-orange/30" />
    </section>
  );
}
