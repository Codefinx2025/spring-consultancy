import { useEffect } from "react";
import { ServicesSection } from "../components/spring/sections";
import SpringHero from "../components/spring/SpringHero";
import { TeamSection } from "../components/spring/TeamSection";
import { PhilosophySection } from "../components/spring/PhilosophySection";
import { BlogSection } from "../components/spring/BlogSection";
import ContactSection from "../components/spring/ContactSection";
import { BackToTop } from "../components/spring/BackToTop";
import { Footer } from "../components/spring/Footer";

export default function Home() {
  useEffect(() => {

    window.history.scrollRestoration = "manual";


    if (window.location.hash) return;

    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();

    const timer = window.setTimeout(toTop, 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <SpringHero />
      <PhilosophySection />
      <ServicesSection />
      <TeamSection />
      <BlogSection />
      <ContactSection />
      <BackToTop />
      <Footer />
    </>
  );
}