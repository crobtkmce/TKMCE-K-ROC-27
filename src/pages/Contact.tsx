
import ContactSection from "../components/sections/ContactSection";
import Reveal from "../components/ui/Reveal";

export default function Contact() {
  return (
    <div className="min-h-screen pt-20 page-atmosphere">
      <Reveal variant="blur">
        <div className="contact-signal">
          <ContactSection />
        </div>
      </Reveal>
    </div>
  );
}
