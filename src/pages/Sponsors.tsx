
import { Handshake, Mail } from "lucide-react";
import Reveal from "../components/ui/Reveal";

import cseLogo from "../assets/images/partners/cse-tkmce.png";
import kaifanLogo from "../assets/images/partners/kaifan.png";
import protomechLogo from "../assets/images/partners/protomech.png";
import stemLogo from "../assets/images/partners/stem-robotics.png";
import elxtronLogo from "../assets/images/partners/elxtron.png";

const CONTACT_EMAIL = "crob@tkmce.ac.in";

const EMAIL_SUBJECT = "Sponsorship Enquiry - TKMCE K-ROC '27";

const EMAIL_BODY = `Hello C-ROB Team,

I am writing to enquire about sponsorship opportunities for TKMCE K-ROC '27.

Regards,`;

const gmailCompose =
  `https://mail.google.com/mail/?view=cm&fs=1` +
  `&to=${encodeURIComponent(CONTACT_EMAIL)}` +
  `&su=${encodeURIComponent(EMAIL_SUBJECT)}` +
  `&body=${encodeURIComponent(EMAIL_BODY)}`;

const mobileMailto =
  `mailto:${CONTACT_EMAIL}` +
  `?subject=${encodeURIComponent(EMAIL_SUBJECT)}` +
  `&body=${encodeURIComponent(EMAIL_BODY)}`;

const previousPartners = [
  {
    name: "Department of Computer Science and Engineering, TKMCE",
    logo: cseLogo,
    background: "bg-slate-100",
    imageClass:
      "w-full max-w-[460px] max-h-[170px] object-contain scale-[1.35]",
  },
  {
    name: "Kaifan Kuzhimandi",
    logo: kaifanLogo,
    background: "bg-slate-800",
    imageClass: "w-full max-w-[270px] max-h-[155px] object-contain",
  },
  {
    name: "Protomech",
    logo: protomechLogo,
    background: "bg-slate-800",
    imageClass:
      "w-full max-w-[400px] max-h-[155px] object-contain scale-[1.5]",
  },
  {
    name: "STEM Robotics International",
    logo: stemLogo,
    background: "bg-slate-100",
    imageClass: "w-full max-w-[340px] max-h-[155px] object-contain",
  },
  {
    name: "ELXTRON Labs",
    logo: elxtronLogo,
    background: "bg-slate-100",
    imageClass: "w-full max-w-[330px] max-h-[145px] object-contain",
  },
];

export default function Sponsors() {
  return (
    <div className="min-h-screen pt-20 page-atmosphere">
      {/* Page introduction */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="container-max relative z-10 text-center">
          <Reveal variant="blur">
            <p className="mb-4 text-sm font-bold tracking-[0.3em] text-kroc-pink">
              COLLABORATION • INNOVATION • IMPACT
            </p>

            <h1 className="font-display text-5xl font-bold md:text-7xl">
              Our <span className="text-kroc-pink">Partners</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/60 md:text-lg">
              Great innovations are built through collaboration. We celebrate
              the organisations that have supported our journey and welcome
              new partnerships for TKMCE Kerala RoboCup '27.
            </p>
          </Reveal>
        </div>

        <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-kroc-pink/20" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full border border-kroc-orange/20" />
      </section>

      {/* Previous partners */}
      <section className="section-padding bg-white/[0.025]">
        <div className="container-max">
          <Reveal variant="up">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                OUR JOURNEY SO FAR
              </p>

              <h2 className="font-display text-3xl font-bold md:text-4xl">
                Previous <span className="text-kroc-pink">Partners</span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/55">
                Acknowledging the organisations whose support has contributed
                to our previous initiatives and events.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7">
            {previousPartners.map((partner, index) => (
              <Reveal
                key={partner.name}
                variant="scale"
                delay={(index % 3) * 120}
                className={`
                  lg:col-span-2
                  ${index === 3 ? "lg:col-start-2" : ""}
                  ${index === 4 ? "lg:col-start-4" : ""}
                  ${index === 4 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:w-full" : ""}
                `}
              >
                <article
                  className={`
                    partner-motion ${partner.background}
                    group flex min-h-[205px] items-center justify-center
                    overflow-hidden rounded-3xl border border-white/10
                    p-8 md:min-h-[225px] md:p-9
                    shadow-xl shadow-black/20
                  `}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className={`
                      ${partner.imageClass}
                      transition-transform duration-500
                      group-hover:scale-105
                    `}
                    loading="lazy"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership invitation */}
      <section className="section-padding">
        <div className="container-max">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-3xl border border-kroc-pink/20 bg-gradient-to-br from-kroc-magenta/70 via-kroc-magenta/40 to-kroc-orange/20 p-8 md:p-14">
              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <Handshake className="mx-auto mb-6 h-12 w-12 text-kroc-orange" />

                <p className="mb-3 text-sm font-bold tracking-[0.25em] text-kroc-pink">
                  PARTNER WITH US
                </p>

                <h2 className="font-display text-3xl font-bold md:text-5xl">
                  Be part of the next wave of innovation.
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-8 text-white/65">
                  Associate your organisation with emerging technologies,
                  robotics, student innovation and the next generation of
                  engineers at TKMCE Kerala RoboCup '27.
                </p>

                {/* Desktop: Gmail Compose */}
                <a
                  href={gmailCompose}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary hidden md:inline-flex"
                >
                  Sponsorship Enquiry <Mail size={18} />
                </a>

                {/* Mobile: Open configured email app */}
                <a
                  href={mobileMailto}
                  className="btn-primary inline-flex md:hidden"
                >
                  Sponsorship Enquiry <Mail size={18} />
                </a>
              </div>

              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-kroc-orange/20" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
