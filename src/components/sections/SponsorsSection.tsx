
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="section-padding scroll-mt-24">
      <div className="container-max text-center">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
          PARTNER WITH US
        </p>

        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Be part of the <span className="text-kroc-pink">innovation.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-white/55">
          Partner with TKMCE Kerala RoboCup '27 and connect your brand with
          technology, creativity and the next generation of innovators.
        </p>

        <Link to="/sponsors" className="btn-primary mt-8">
          Explore Sponsorship <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
