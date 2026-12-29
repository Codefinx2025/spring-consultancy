import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  HeartHandshake,
  ShieldCheck,
  Target,
  Zap,
} from "lucide-react";
import { services, modules, articles } from "../../lib/spring-data";
import office from "../../assets/spring-office.png";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../components/ui/accordion";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dash" />
      {children}
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`stats-wrap ${animate ? "stats-visible" : ""}`}>
      <div className="container stats-grid">
        {[
          { value: "100", suffix: "%", label: "SLA Response", note: "Here when you need us" },
          {
            value: "95",
            suffix: "%",
            label: "SLA Resolution",
            note: "Focused on getting it right",
          },
          { value: "9", suffix: "", label: "SAP Modules Covered", note: "Connected expertise" },
          { value: "9", suffix: "", label: "Industries Served", note: "Business-first thinking" },
        ].map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-number">
              {s.value}
              <span>{s.suffix || "."}</span>
            </div>
            <strong>{s.label}</strong>
            <small>{s.note}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutSection({ extended = false }: { extended?: boolean }) {
  return (
    <section className="section about-section">
      <div className="container about-grid">
        <div className="about-photo">
          <img
            src={office}
            alt="Illustrative consulting team collaborating in a contemporary office"
            loading="lazy"
          />
          <div className="photo-caption">
            <HeartHandshake size={24} />
            <span>
              Built on expertise.
              <br />
              <strong>Driven by partnership.</strong>
            </span>
          </div>
          <span className="photo-label">A PERSPECTIVE ON PARTNERSHIP · ILLUSTRATIVE IMAGE</span>
        </div>
        <div className="about-copy">
          <Eyebrow>BEYOND THE IMPLEMENTATION</Eyebrow>
          <h2>
            Your SAP partner.
            <br />
            <span className="text-muted-foreground">For the long run.</span>
          </h2>
          <p>
            At SPRING Consultancy, we believe successful SAP solutions go beyond implementation. We
            work alongside businesses to improve processes, manage change, and ensure long-term
            system performance.
          </p>
          <p>
            From your first implementation to the everyday challenges that follow, we bring
            technical expertise and a genuine understanding of your business.
          </p>
          <div className="about-values">
            <span>
              <CheckCheck size={18} /> Business-first consulting
            </span>
            <span>
              <CheckCheck size={18} /> End-to-end SAP expertise
            </span>
            <span>
              <CheckCheck size={18} /> A partnership that stays
            </span>
          </div>
          <Link to={extended ? "/contact" : "/about"} className="text-link">
            {extended ? "Meet your next SAP partner" : "Get to know SPRING"}{" "}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
      {extended && (
        <div className="container mission-grid">
          <div>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h3>Make technology work for people.</h3>
            <p>
              Help businesses solve complex challenges, improve operations and realize lasting value
              from their SAP environment.
            </p>
          </div>
          <div>
            <Eyebrow>OUR VISION</Eyebrow>
            <h3>A stronger business, together.</h3>
            <p>
              Be a trusted long-term technology partner, supporting continuous improvement through
              practical expertise and meaningful collaboration.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

// sections.tsx eke parana serviceCards saha ServicesSection wenuwata meka danna.
// React import: import { useState, useEffect, useRef } from "react";  (useState wena thanaka nathnam ain karanna)
// Dialog imports wena thanaka use wenne nathnam ain karanna.

const serviceCards = [
  {
    title: "SAP Engagements",
    description:
      "We partner with clients to deliver end-to-end SAP solutions tailored to specific business needs, focusing on operational efficiency and scalability. Our engagements emphasize strategic alignment, quality delivery, and measurable business outcomes.",
    image: "/service-1.jpg",
    points: ["Strategic alignment", "Quality delivery", "Measurable business outcomes"],
  },
  {
    title: "SAP Support Services",
    description:
      "Our support services ensure your SAP systems run smoothly through timely issue resolution, system optimization, and user assistance. We offer both on-demand and SLA-driven support tailored to your operational requirements.",
    image: "/service-4.jpg",
    points: ["Timely issue resolution", "System optimization", "On-demand or SLA-driven support"],
  },
  {
    title: "Resource Deployment",
    description:
      "We provide experienced SAP professionals for short-term tasks or long-term assignments across functional and technical areas. Our resource model ensures agility, expertise, and immediate value to your internal teams.",
    image: "/service-3.jpg",
    points: ["Short-term and long-term assignments", "Functional and technical expertise", "Immediate value to your team"],
  },
  {
    title: "Training and Development",
    description:
      "We deliver role-based SAP training to empower end users and IT teams for effective system usage and adoption. Our approach combines practical learning with business process insights to drive long-term performance.",
    image: "/service-2.jpg", // training photo ekak danna
    points: ["Role-based training", "For end users and IT teams", "Practical, process-focused learning"],
  },
];

// Typography system (anith sections walatath meka use karanna)
const EYEBROW =
  "!m-0 !text-[12px] md:!text-[13px] !font-semibold uppercase !tracking-[2px] !text-green-700";
const H2 =
  "!mb-4 !mt-3 !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] md:!text-[38px] lg:!text-[42px]";
const BODY =
  "!m-0 max-w-[650px] !font-['Manrope',sans-serif] !text-[15px] !leading-[1.8] md:!text-[17px]";

export function ServicesSection({ full = false }: { full?: boolean }) {
  const stackRef = useRef<HTMLDivElement>(null);

  // Parent ekaka overflow hidden/auto thiyenawanam sticky wada karanne na. Eka methanin hadanawa.
  useEffect(() => {
    const changed: { el: HTMLElement; x: string; y: string }[] = [];
    let el = stackRef.current?.parentElement ?? null;

    while (el) {
      const { overflowX, overflowY } = getComputedStyle(el);
      const blocks = /hidden|auto|scroll/.test(`${overflowX} ${overflowY}`);
      const reallyScrolls =
        /auto|scroll/.test(overflowY) && el.scrollHeight > el.clientHeight + 1;

      if (blocks && !reallyScrolls) {
        changed.push({ el, x: el.style.overflowX, y: el.style.overflowY });
        el.style.setProperty("overflow-x", "clip", "important");
        el.style.setProperty("overflow-y", "visible", "important");
      }
      el = el.parentElement;
    }

    return () => {
      changed.forEach(({ el, x, y }) => {
        el.style.overflowX = x;
        el.style.overflowY = y;
      });
    };
  }, []);

  return (
    <section
      className="section services-section !py-16 font-['Manrope',sans-serif] lg:!py-24"
      id="services"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');`}</style>

      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">

        <header className="mb-10 lg:mb-14">
          <p className={EYEBROW}>
            Our Services
          </p>

          <h2 className={`${H2} max-w-[900px] !text-[#062B1A]`}>
            We bring ideas to life by combining years of experience with the expertise of our talented team.
          </h2>

          {/* Three-line decoration */}
          <div aria-hidden="true" className="mt-5 mb-4 flex gap-1">
            <span className="h-px w-8 bg-[#062B1A]/30" />
            <span className="h-px w-8 bg-[#4CAF50]" />
            <span className="h-px w-8 bg-[#062B1A]/30" />
          </div>

          <p className="!m-0 max-w-[650px] !text-[15px] !leading-[1.8] !text-[#4B5B52] md:!text-[17px]">
            Discover our SAP services designed to simplify business processes,
            improve operational efficiency, and support sustainable growth.
          </p>

          {!full && (
            <Link to="/services" className="text-link !mt-5 !text-sm">
              Explore all services <ArrowUpRight size={18} />
            </Link>
          )}
        </header>


        {/* Sticky stack (desktop witharai; mobile wala normal list ekak) */}
        <div ref={stackRef} className="flex flex-col gap-6 lg:gap-[8vh]">
          {serviceCards.map((s, i) => (
            <article
              key={s.title}
              // navbar eka yatin: 120px + card ekin ekata 16px
              style={{ top: 120 + i * 16, zIndex: i + 1 }}
              className="group grid overflow-hidden rounded-3xl border border-[#062B1A]/10 bg-white shadow-[0_-8px_32px_rgba(6,43,26,0.10)] lg:sticky lg:min-h-[500px] lg:grid-cols-[1.05fr_1fr]"
            >
              <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
                <h3 className="!m-0 !font-['Manrope',sans-serif] !text-[24px] !font-semibold !leading-[1.25] !tracking-[-0.6px] !text-[#062B1A] md:!text-[30px]">
                  {s.title}
                </h3>
                <p className={`${BODY} !mt-4 !text-[15px] !text-gray-600 md:!text-[16px]`}>
                  {s.description}
                </p>

                <ul className="!m-0 !mt-6 !list-none divide-y divide-[#062B1A]/10 border-y border-[#062B1A]/10 !p-0">
                  {s.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 py-3 text-[14px] font-medium text-[#062B1A]">
                      <Check size={16} className="shrink-0 text-[#4CAF50]" />
                      {point}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-[#062B1A] py-1.5 pl-6 pr-1.5 text-[14px] font-semibold !text-white !no-underline transition-colors hover:bg-[#0B5A34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4CAF50]"
                >
                  Make Appointment
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#062B1A]">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>

              <div className="relative order-first min-h-[220px] p-3 lg:order-none">
                <div className="absolute inset-3 overflow-hidden rounded-2xl">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ModuleExplorer() {
  const [active, setActive] = useState("SAP FICO");
  const selected = modules.find((m) => m.name === active) ?? modules[0];
  if (!selected) return null;

  return (
    <section className="section modules-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>ONE PARTNER. CONNECTED EXPERTISE.</Eyebrow>
            <h2>
              Nine modules.
              <br />
              One bigger picture.
            </h2>
          </div>
          <p className="heading-aside">
            Explore the expertise that connects
            <br />
            every part of your business.
          </p>
        </div>
        <div className="module-explorer">
          <div className="module-list" role="tablist" aria-label="SAP modules">
            {modules.map((m) => (
              <button
                type="button"
                key={m.name}
                role="tab"
                aria-selected={m.name === active}
                id={`tab-${m.name.replaceAll(" ", "-")}`}
                aria-controls="module-detail"
                onClick={() => setActive(m.name)}
                className={active === m.name ? "is-active" : ""}
              >
                <m.icon size={20} />
                {m.name}
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          <div
            id="module-detail"
            role="tabpanel"
            aria-labelledby={`tab-${active.replaceAll(" ", "-")}`}
            className="module-detail"
          >
            <div className="module-art">
              <div className="module-art-ring" />
              <div className="module-art-ring ring-small" />
              <selected.icon size={64} strokeWidth={1} />
              <span className="module-art-dot" />
              <span className="module-art-dot dot-two" />
            </div>
            <span className="eyebrow">{selected.name}</span>
            <h3>{selected.label}</h3>
            <p>{selected.description}</p>
            <Link to="/contact" className="text-link">
              Talk to a specialist <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="section trust-section">
      <div className="container">
        <div className="trust-heading">
          <Eyebrow>THE SPRING DIFFERENCE</Eyebrow>
          <h2>
            More than consultants.
            <br />
            <span>Your long-term technology partner.</span>
          </h2>
          <p>
            Good technology needs great people behind it.
            <br />
            We bring both, with a partnership built around your success.
          </p>
        </div>
        <div className="trust-grid">
          {[
            {
              icon: ShieldCheck,
              title: "Expertise you can rely on",
              text: "Practical SAP knowledge to navigate complex systems and real business challenges.",
            },
            {
              icon: Zap,
              title: "Support that stays with you",
              text: "Responsive, ongoing assistance to keep your SAP environment working at its best.",
            },
            {
              icon: Target,
              title: "Your business comes first",
              text: "Solutions shaped by your priorities. Not technology for technology’s sake.",
            },
            {
              icon: HeartHandshake,
              title: "A genuine partnership",
              text: "A team that works alongside you, through implementation and everything after.",
            },
          ].map((t) => (
            <div key={t.title}>
              <t.icon size={27} strokeWidth={1.5} />
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>A CLEAR PATH FORWARD</Eyebrow>
            <h2>
              From understanding
              <br />
              to lasting impact.
            </h2>
          </div>
          <p className="heading-aside">
            A thoughtful process.
            <br />A shared goal. A better SAP environment.
          </p>
        </div>
        <div className="process-grid">
          {[
            {
              title: "Understand",
              text: "We listen first. Your business, your requirements and the challenges holding you back.",
            },
            {
              title: "Analyze",
              text: "We review your SAP landscape and identify the opportunities that matter most.",
            },
            {
              title: "Implement",
              text: "We deliver the right solutions, with technical precision and business alignment.",
            },
            {
              title: "Support",
              text: "We stay alongside you with ongoing support, optimization and continuous improvement.",
            },
          ].map((s, i) => (
            <div className="process-step" key={s.title}>
              <span className="step-number">
                0{i + 1}
                <ArrowRight size={20} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceFinder() {
  const [challenge, setChallenge] = useState<string | null>(null);
  const choices = [
    { label: "We’re starting with SAP", match: "SAP Implementation" },
    { label: "Our system needs support", match: "SAP Application Support" },
    { label: "Our business needs have changed", match: "SAP Change Requests" },
    { label: "We need expert guidance", match: "SAP Consulting" },
  ];
  const match = choices.find((c) => c.label === challenge);

  return (
    <section className="finder-section">
      <div className="container finder-grid">
        <div>
          <Eyebrow>FIND YOUR NEXT STEP</Eyebrow>
          <h2>
            What’s your
            <br />
            SAP challenge?
          </h2>
          <p>A little direction can make a big difference.</p>
        </div>
        <div>
          <div className="finder-options">
            {choices.map((c) => (
              <button
                type="button"
                key={c.label}
                aria-pressed={challenge === c.label}
                className={challenge === c.label ? "selected" : ""}
                onClick={() => setChallenge(c.label)}
              >
                {c.label}
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
          {match && (
            <div className="finder-result" aria-live="polite">
              <span>A good place to start</span>
              <h3>{match.match}</h3>
              <p>{services.find((s) => s.title === match.match)?.description}</p>
              <Link to="/contact" className="text-link">
                Let’s discuss it <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Comparison() {
  const [mode, setMode] = useState("Support");

  return (
    <section className="section">
      <div className="container comparison">
        <Eyebrow>CHOOSE THE RIGHT APPROACH</Eyebrow>
        <h2>A service for every stage.</h2>
        <div className="comparison-tabs">
          {["Implementation", "Support", "Consulting"].map((m) => (
            <button
              type="button"
              className={mode === m ? "selected" : ""}
              key={m}
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="comparison-content">
          <div>
            <h3>
              {mode === "Support"
                ? "Keep your SAP environment moving."
                : mode === "Implementation"
                  ? "Build a foundation for your business."
                  : "Find clarity before your next step."}
            </h3>
            <p>
              {mode === "Support"
                ? "Best for organizations already running SAP that need reliable issue resolution and system monitoring."
                : mode === "Implementation"
                  ? "Best for organizations introducing SAP or planning a new implementation aligned to their business processes."
                  : "Best for organizations reviewing processes, exploring improvements or making decisions about their SAP landscape."}
            </p>
          </div>
          <ul className="detail-list">
            {(mode === "Support"
              ? services[1]
              : mode === "Implementation"
                ? services[0]
                : services[3]
            )?.details.map((d) => (
              <li key={d}>
                <Check size={18} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function BlogSection({ full = false }: { full?: boolean }) {
  return (
    <section className="section blog-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>THE SPRING PERSPECTIVE</Eyebrow>
            <h2>
              Ideas for a smarter
              <br />
              SAP environment.
            </h2>
          </div>
          {!full && (
            <Link to="/blog" className="text-link">
              All insights <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
        <div className="blog-grid">
          {articles.map((a) => (
            <Link to={`/blog/${a.slug}`} className="blog-card" key={a.slug}>
              <div className={`editorial-art art-${a.art}`}>
                <span className="art-line a1" />
                <span className="art-line a2" />
                <span className="art-line a3" />
                <span className="editorial-art-label">SPRING / PERSPECTIVES</span>
                <ArrowUpRight size={24} />
              </div>
              <div className="article-meta">
                {a.category}
                <span>5 MIN READ</span>
              </div>
              <h3>{a.title}</h3>
              <p>{a.intro}</p>
              <span className="text-link">
                Read insight <ArrowUpRight size={17} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="section faq-section">
      <div className="container faq-grid">
        <div>
          <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
          <h2>
            Questions?
            <br />
            Let’s start here.
          </h2>
          <p>Can’t find what you’re looking for?</p>
          <Link to="/contact" className="text-link">
            Ask our team <ArrowUpRight size={18} />
          </Link>
        </div>
        <Accordion type="single" collapsible>
          {[
            {
              q: "Can you support an existing SAP implementation?",
              a: "Yes. Our application support, consulting and maintenance services are designed to help organizations get more from their existing SAP environments. We begin by understanding your landscape and priorities.",
            },
            {
              q: "Which SAP modules do you work with?",
              a: "Our expertise covers SAP FICO, MM/WM, SD, PP, ABAP, Basis, Security, EWM and PM. We consider connected business processes as well as individual modules.",
            },
            {
              q: "How do we get started?",
              a: "Send a consultation request with a brief description of your requirements. You can suggest a preferred date and time; this is a request, not a confirmed appointment.",
            },
            {
              q: "Can you help with custom requirements?",
              a: "Our change request and ABAP development services cover enhancements and custom technical solutions. We define the scope and approach together before proceeding.",
            },
          ].map((f, i) => (
            <AccordionItem value={String(i)} key={f.q}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <Eyebrow>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
          <h2>
            Let’s make your SAP
            <br />
            environment work better.
          </h2>
          <p>A complex challenge. A new opportunity. We’re ready when you are.</p>
        </div>
        <Link to="/contact" className="button">
          Schedule a Consultation <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}