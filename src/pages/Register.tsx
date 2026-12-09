
import Reveal from "../components/ui/Reveal";

export default function Register() {
  return (
    <section className="min-h-screen page-atmosphere px-4 pb-20 pt-36">
      <div className="container-max">
        <Reveal variant="left">
          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-kroc-pink">
            PARTICIPANT REGISTRATION
          </p>
        </Reveal>

        <Reveal variant="blur" delay={100}>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            Register for <span className="text-kroc-pink">K-ROC '27.</span>
          </h1>
        </Reveal>

        <Reveal variant="up" delay={200}>
          <p className="mt-6 max-w-2xl leading-relaxed text-white/60">
            Registration will be available here. Details about participant
            registration and individual event selection will be announced soon.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={300}>
          <div className="glass-effect form-motion mt-10 max-w-2xl rounded-2xl border border-kroc-pink/10 p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-kroc-pink/10 text-kroc-pink">
              <span className="text-xl">✦</span>
            </div>

            <h2 className="font-display text-xl font-bold">
              Registration coming soon
            </h2>

            <p className="mt-3 leading-7 text-white/60">
              The registration system is currently under development.
              Stay tuned for registration announcements.
            </p>

            <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-kroc-pink to-kroc-orange" />
            </div>

            <p className="mt-3 text-xs tracking-wider text-white/40">
              SYSTEM UNDER DEVELOPMENT
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
