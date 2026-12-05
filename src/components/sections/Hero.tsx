
import { Link } from "react-router-dom";
import heroImage from "../../assets/images/humanoid.png";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div className="container-max grid items-center gap-8 py-16 lg:grid-cols-2">

        <div className="relative z-10 order-2 lg:order-2">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-kroc-pink/30 bg-kroc-pink/10 px-4 py-2 text-xs font-bold tracking-[0.18em] text-kroc-pink">
            <span className="h-2 w-2 rounded-full bg-kroc-pink" />
            20–21 FEBRUARY 2027 · KERALA, INDIA
          </div>

          <p className="mb-6 text-xs font-bold tracking-[0.35em] text-white/50">
            TKM COLLEGE OF ENGINEERING PRESENTS
          </p>

          <h1 className="font-display text-6xl font-black leading-[1.05] sm:text-7xl xl:text-8xl">
            TKMCE
            <span className="mt-2 block bg-gradient-to-r from-kroc-pink to-kroc-orange bg-clip-text text-transparent">
              K-ROC '27
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/65">
            Where innovation meets intelligence. Experience two days of
            robotics, technology, creativity and competition.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/events" className="btn-primary">
              Explore the Event <ArrowUpRight size={18} />
            </Link>

            <Link to="/register" className="btn-secondary">
              Register Now
            </Link>
          </div>

          <a
            href="#about"
            className="mt-16 inline-flex items-center gap-4 text-xs text-white/40 transition hover:text-kroc-pink"
          >
            <span className="h-px w-12 bg-kroc-pink/50" />
            SCROLL TO EXPLORE
            <ArrowDown size={15} />
          </a>
        </div>

        <div className="relative order-1 flex h-[440px] items-center justify-center lg:order-1 lg:h-[650px]">
          <div className="absolute inset-0 rounded-full bg-kroc-pink/10 blur-[100px]" />

          <img
            src={heroImage}
            alt="K-ROC humanoid robot artwork"
            className="relative z-10 h-full w-full object-contain object-center"
            style={{
              maskImage:
                "linear-gradient(to bottom, black 65%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 65%, transparent 100%)",
            }}
          />
        </div>

      </div>
    </section>
  );
}
