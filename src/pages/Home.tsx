
import Hero from "../components/sections/Hero";
import CountdownSection from "../components/sections/CountdownSection";
import AboutSection from "../components/sections/AboutSection";
import EventsSection from "../components/sections/EventsSection";
import ScheduleSection from "../components/sections/ScheduleSection";
import SponsorsSection from "../components/sections/SponsorsSection";
import ContactSection from "../components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <CountdownSection />
      <AboutSection />
      <EventsSection />
      <ScheduleSection />
      <SponsorsSection />
      <ContactSection />
    </>
  );
}
