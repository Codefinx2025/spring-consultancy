import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";


const SLIDES = ["/slide-1.jpg", "/slide-2.jpg", "/slide-3.jpg"];
const SLIDE_DURATION = 7000;
const ZOOM_DURATION = 6500;
const ZOOM_FROM = 1.18; 


const TEXT_ANIMATION: Record<
  string,
  { delay: number; duration: number; y: number }
> = {
  heading: { delay: 500, duration: 2200, y: 24 },
  description: { delay: 1300, duration: 1900, y: 0 },
  cta: { delay: 1900, duration: 1600, y: 0 },
};


const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Team", to: "/#team" },
  { label: "Services", to: "/#services" },
  { label: "SAP Blog", to: "/#blog" },
  { label: "Contact", to: "/#contact" },
];


const GLASS =
  "!border-0 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150";

export default function SpringHero() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { pathname, hash, key } = useLocation();


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  useEffect(() => {
    const timer = window.setTimeout(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

      if (!hash) {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior, block: "start" });
      else console.warn(`id="${hash.slice(1)}" thiyena section ekak naha`);
    }, 100);

    return () => window.clearTimeout(timer);
  }, [pathname, hash, key]);

  
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    slideRefs.current[active]?.animate(
      [{ transform: `scale(${ZOOM_FROM})` }, { transform: "scale(1)" }],
      { duration: ZOOM_DURATION, easing: "cubic-bezier(0.25, 0.6, 0.3, 1)" },
    );
  }, [active]);

  // Auto slide
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % SLIDES.length),
      SLIDE_DURATION,
    );
    return () => window.clearTimeout(timer);
  }, [active]);

  
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements =
      contentRef.current?.querySelectorAll<HTMLElement>("[data-animate]") ?? [];

    const animations = Array.from(elements, (el) => {
      const { delay, duration, y } = TEXT_ANIMATION[el.dataset.animate!];
      return el.animate(
        [
          { opacity: 0, transform: `translateY(${y}px)` },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration,
          delay,
          easing: "cubic-bezier(0.33, 0, 0.2, 1)",
          fill: "backwards", 
        },
      );
    });

    return () => animations.forEach((animation) => animation.cancel());
  }, [active]);

  return (
    <>
   
      <header className="fixed inset-x-0 top-0 z-50 pt-3 font-['Manrope',sans-serif] text-[#062B1A] md:pt-4">
        <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10">
          <div
            className={`flex h-16 items-center justify-between gap-4 rounded-[18px] px-4 transition-colors duration-300 md:h-[68px] ${GLASS} ${
              scrolled ? "bg-[#F1F6F2]/95" : "bg-white/85"
            }`}
          >
            <Link
              to="/"
              className="flex shrink-0 items-center no-underline"
              aria-label="Spring Consultancy Home"
            >
              <img
                src="/Logo.png"
                alt="Spring Consultancy"
                className="h-11 w-auto object-contain md:h-[52px]"
              />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = `${pathname}${hash}` === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    aria-current={isActive ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium !text-[#062B1A] no-underline transition-colors hover:bg-[#062B1A]/10 xl:px-3.5 ${
                      isActive ? "bg-[#062B1A]/10" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              to="/#contact"
              className="hidden whitespace-nowrap rounded-full bg-[#062B1A] px-5 py-2.5 text-[14px] font-semibold !text-white no-underline transition-colors hover:bg-[#0B5A34] lg:inline-block"
            >
              Make an Appointment
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#062B1A] text-white lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {menuOpen && (
            <nav
              aria-label="Mobile"
              className={`mt-2 flex max-h-[calc(100svh-100px)] flex-col gap-1 overflow-y-auto rounded-[22px] bg-white/95 p-3 lg:hidden ${GLASS}`}
            >
              {[...NAV_LINKS, { label: "Make an Appointment", to: "/#contact" }].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium !text-[#062B1A] no-underline hover:bg-[#062B1A]/10"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </header>

      <section className="relative isolate flex min-h-[max(640px,100svh)] flex-col justify-end overflow-hidden bg-[#062B1A] font-['Manrope',sans-serif] text-white">
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');`}</style>


        {SLIDES.map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            aria-hidden="true"
            style={{ backgroundImage: `url(${src})` }}
            className={`absolute inset-0 -z-20 bg-cover bg-[position:70%_center] transition-opacity duration-[1800ms] ease-in-out motion-reduce:transition-none ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}


        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#04180E]/75 via-[#04180E]/30 via-45% to-transparent to-75%" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-gradient-to-t from-[#04180E]/75 via-[#04180E]/25 to-transparent" />
        <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#04180E]/55 to-transparent" />


        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-[max(2.5rem,calc((100%-1280px)/2))]">
          {SLIDES.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === active}
              className={`flex items-center gap-3 py-1 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A7E36B] ${
                i === active ? "text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              0{i + 1}
              <span
                className={`h-px transition-all duration-500 ${
                  i === active ? "w-10 bg-[#A7E36B]" : "w-5 bg-current"
                }`}
              />
            </button>
          ))}
        </div>

        
        <div
          ref={contentRef}
          className="mx-auto flex w-full max-w-[1360px] flex-col gap-8 px-6 pb-12 pt-28 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-16"
        >
          <div>
            
            <h1
              data-animate="heading"
              className="!m-0 max-w-[650px] text-left !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] !text-white md:!text-[40px] lg:!text-[48px]"
            >
              SAP Consulting
              <br />
              That Stays With You
            </h1>
            <div data-animate="description">
              <p className="!mb-0 !mt-4 max-w-[560px] !text-[15px] !leading-[1.8] !text-white/90 md:!text-[17px]">
                Implementation is just the beginning. We help your business solve
                challenges, adapt to change, and get more from SAP after go-live.
              </p>
              <Link
                to="/#services"
                className="mt-4 inline-block text-[15px] font-semibold !text-[#DDECB8] underline decoration-[#5DB752] underline-offset-8 hover:text-white"
              >
                Explore our services
              </Link>
            </div>
          </div>

          <div data-animate="cta" className="shrink-0 self-start lg:self-auto">
            <Link
              to="/#contact"
              className="group inline-flex items-center gap-4 rounded-full bg-[#A7E36B] py-1.5 pl-6 pr-1.5 text-[14px] font-semibold !text-[#062B1A] transition hover:bg-[#DDECB8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Schedule a Consultation
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0B5A34] text-[#A7E36B]">
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:rotate-45"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}