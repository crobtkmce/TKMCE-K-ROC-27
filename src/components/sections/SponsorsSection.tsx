
import { Link } from "react-router-dom";
import { ArrowUpRight, Handshake } from "lucide-react";

export default function SponsorsSection() {
  return (
    <section id="sponsors" className="section-padding scroll-mt-24">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-kroc-magenta/40 to-kroc-orange/10 p-8 text-center md:p-14">
          <div className="relative z-10 mx-auto max-w-2xl">
            <Handshake className="mx-auto mb-6 h-10 w-10 text-kroc-orange" />

            <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
              OUR PARTNERS
            </p>

            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Innovation grows through{" "}
              <span className="text-kroc-pink">collaboration.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/60">
              Discover the organisations that have supported our journey
              and explore partnership opportunities for K-ROC '27.
            </p>

            <Link to="/sponsors" className="btn-primary mt-8">
              Explore Our Partners <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-kroc-pink/20" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-kroc-orange/20" />
        </div>
      </div>
    </section>
  );
}
