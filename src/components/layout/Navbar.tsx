
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Schedule", to: "/schedule" },
  { label: "Sponsors", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors duration-200 ${
    isActive
      ? "font-semibold text-kroc-pink"
      : "text-white/70 hover:text-kroc-pink"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const id = location.hash.slice(1);

      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    closeMenu();
  }, [location.pathname, location.hash]);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-kroc-plum/85 backdrop-blur-xl">
      <nav className="container-max flex h-20 items-center justify-between">

        <Link
          to="/"
          onClick={closeMenu}
          className="flex flex-col leading-tight"
        >
          <span className="font-display text-xl font-extrabold tracking-wide">
            K-ROC <span className="text-kroc-pink">'27</span>
          </span>

          <span className="text-[10px] tracking-[0.2em] text-white/50">
            TKMCE KERALA ROBOCUP
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={linkClass}
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/register"
            className="btn-primary !px-5 !py-2.5 text-sm"
          >
            Register Now
          </Link>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-kroc-plum px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.end}
                onClick={closeMenu}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}

            <Link
              to="/register"
              onClick={closeMenu}
              className="btn-primary"
            >
              Register Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
