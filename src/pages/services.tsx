
import {
  ServicesSection,
  ModuleExplorer,
  ServiceFinder,
  Comparison,
  FAQ,
  CTA,
  PageIntro,
} from "../components/spring/sections";


export default function Services() {


  return (
    <>
      <PageIntro
        eyebrow="OUR SAP EXPERTISE"
        title="Enterprise SAP solutions that move your business forward."
        description="From your first implementation to the next improvement. The right expertise at every stage."
      />
      <ServicesSection full />
      <ModuleExplorer />
      <ServiceFinder />
      <Comparison />
      <FAQ />
      <CTA />
    </>
  );
}