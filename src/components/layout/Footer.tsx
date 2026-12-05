
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-kroc-plum py-10">
      <div className="container-max flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <h2 className="font-display text-xl font-extrabold">
            K-ROC <span className="text-kroc-pink">'27</span>
          </h2>
          <p className="mt-2 text-sm text-white/50">
            TKMCE Kerala RoboCup · 20–21 February 2027
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-sm text-white/60">
          <Link to="/" className="hover:text-kroc-pink">Home</Link>
          <Link to="/about" className="hover:text-kroc-pink">About</Link>
          <Link to="/events" className="hover:text-kroc-pink">Events</Link>
          <Link to="/contact" className="hover:text-kroc-pink">Contact</Link>
        </div>

        <p className="text-xs text-white/40">
          © 2027 C-ROB, TKMCE. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
