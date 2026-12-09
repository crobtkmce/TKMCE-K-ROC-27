
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

const EMAIL = "crob@tkmce.ac.in";
const SUBJECT = "Enquiry - TKMCE K-ROC '27";
const BODY = `Hello C-ROB Team,

I would like to know more about TKMCE K-ROC '27.

Regards,`;

const gmailCompose =
  `https://mail.google.com/mail/?view=cm&fs=1` +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`;

const mobileMailto =
  `mailto:${EMAIL}` +
  `?subject=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`;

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

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center gap-5 text-sm text-white/60">
            <Link to="/" className="hover:text-kroc-pink">Home</Link>
            <Link to="/about" className="hover:text-kroc-pink">About</Link>
            <Link to="/events" className="hover:text-kroc-pink">Events</Link>
            <Link to="/contact" className="hover:text-kroc-pink">Contact</Link>
          </div>

          {/* Desktop: Gmail Compose */}
          <a
            href={gmailCompose}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-kroc-pink"
          >
            <Mail size={15} />
            {EMAIL}
          </a>

          {/* Mobile: Default email app */}
          <a
            href={mobileMailto}
            className="inline-flex md:hidden items-center gap-2 text-sm text-white/60 transition-colors hover:text-kroc-pink"
          >
            <Mail size={15} />
            {EMAIL}
          </a>
        </div>

        <p className="text-xs text-white/40">
          © 2027 C-ROB, TKMCE. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
