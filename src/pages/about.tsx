
import {
  AboutSection,
  TrustSection,
  ProcessSection,
  CTA,
  PageIntro,
} from "../components/spring/sections";

export default function About() {
 

  return (
    <>
      <PageIntro
        eyebrow="THIS IS SPRING"
        title="Your SAP partner beyond implementation."
        description="Technical expertise. A business-first mindset. A team that stays alongside you."
      />
      <AboutSection extended />
      <TrustSection />
      <ProcessSection />
      <CTA />
    </>
  );
}