
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ScheduleSection() {
  return (
    <section id="schedule" className="section-padding scroll-mt-24">
      <div className="container-max">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
          THE TIMELINE
        </p>

        <div className="glass-effect rounded-3xl p-8 md:p-14">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-4xl font-bold">
                Two days. <span className="text-kroc-pink">Countless possibilities.</span>
              </h2>

              <p className="mt-5 max-w-xl leading-relaxed text-white/55">
                Get ready for two days filled with robotics, technology,
                innovation and competition.
              </p>

              <p className="mt-6 font-bold tracking-widest text-kroc-pink">
                20–21 FEBRUARY 2027
              </p>
            </div>

            <Link to="/schedule" className="btn-primary shrink-0">
              View Schedule <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
