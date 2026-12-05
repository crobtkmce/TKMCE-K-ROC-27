
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding scroll-mt-24">
      <div className="container-max">
        <div className="rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/40 to-kroc-plum p-10 text-center md:p-16">
          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
            GET IN TOUCH
          </p>

          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Have questions?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-white/60">
            Reach out to the organising team for enquiries and assistance
            regarding TKMCE Kerala RoboCup '27.
          </p>

          <Link to="/contact" className="btn-primary mt-8">
            Contact Us <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
