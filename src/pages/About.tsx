import AboutSection from "../components/sections/AboutSection";
import ObjectivesSection from "../components/sections/ObjectivesSection";
import Reveal from "../components/ui/Reveal";

export default function About() {
  return (
    <div className="min-h-screen pt-20 page-atmosphere">
      <Reveal variant="blur">
        <div className="about-orbit">
          <AboutSection />
        </div>
      </Reveal>

      <Reveal variant="left" delay={150}>
        <ObjectivesSection />
      </Reveal>
    </div>
  );
}