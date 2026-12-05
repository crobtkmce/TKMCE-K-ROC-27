
import { Link } from "react-router-dom";
import { Bot, Code2, Lightbulb, ArrowUpRight } from "lucide-react";

const events = [
  {
    number: "01",
    category: "COMPETITION",
    title: "Robotics Competitions",
    description:
      "Put your engineering and robotics skills to the test through challenges that demand creativity, precision and problem-solving.",
    icon: Bot,
  },
  {
    number: "02",
    category: "INNOVATION",
    title: "Hireathon",
    description:
      "Bring your ideas to life through an innovation-driven challenge. Collaborate, build and demonstrate your problem-solving abilities.",
    icon: Code2,
  },
  {
    number: "03",
    category: "EXHIBITION",
    title: "Project Expos",
    description:
      "Discover creative projects and engineering solutions. Present ideas, demonstrate prototypes and exchange knowledge.",
    icon: Lightbulb,
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="section-padding scroll-mt-24">
      <div className="container-max">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
          WHAT'S HAPPENING
        </p>

        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Explore the <span className="text-kroc-pink">events.</span>
          </h2>

          <Link to="/events" className="text-sm font-semibold text-kroc-pink hover:text-kroc-orange">
            View all events <ArrowUpRight className="inline" size={16} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {events.map((event) => {
            const Icon = event.icon;

            return (
              <div
                key={event.number}
                className="glass-effect group relative overflow-hidden rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:border-kroc-pink/40"
              >
                <span className="absolute right-6 top-0 text-8xl font-black text-white/[0.035]">
                  {event.number}
                </span>

                <span className="inline-block rounded-full border border-kroc-pink/30 bg-kroc-pink/10 px-3 py-2 text-[10px] font-bold tracking-widest text-kroc-pink">
                  {event.category}
                </span>

                <div className="mt-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-kroc-pink/20 bg-kroc-pink/10 text-kroc-pink">
                  <Icon size={27} />
                </div>

                <h3 className="mt-7 text-2xl font-bold">{event.title}</h3>
                <p className="mt-5 min-h-24 leading-relaxed text-white/55">
                  {event.description}
                </p>

                <Link
                  to="/events"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-kroc-pink hover:text-kroc-orange"
                >
                  Explore event <ArrowUpRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
