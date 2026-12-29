import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";


import accountIcon from "../../assets/icons/account.png";
import agileIcon from "../../assets/icons/agile.png";
import clientIcon from "../../assets/icons/clientcentric.png";
import collaborativeIcon from "../../assets/icons/collaborative.png";
import excellentIcon from "../../assets/icons/excelletn.png";
import innovationIcon from "../../assets/icons/Innovation.png";
import integrityIcon from "../../assets/icons/integration.png";

type Card = { title: string; text: string; image: string; icon: string };


const CARDS: Card[] = [
  {
    title: "Integrity",
    text: "We uphold honesty, transparency, and ethical practices in every engagement, building lasting relationships based on trust.",
    image: "/Integrity & Trust.png",
    icon: integrityIcon,
  },
  {
    title: "Client-Centricity",
    text: "We put our clients first, understanding their unique needs and delivering tailored SAP solutions that create real business value.",
    image: "/client.png",
    icon: clientIcon,
  },
  {
    title: "Excellence",
    text: "We maintain high standards of quality, technical expertise, and continuous improvement in everything we do.",
    image: "/excellent.png",
    icon: excellentIcon,
  },
  {
    title: "Accountability",
    text: "We take ownership of our commitments and responsibilities, ensuring reliable delivery and consistent results.",
    image: "/account.png",
    icon: accountIcon,
  },
  {
    title: "Agility",
    text: "We adapt quickly to changing business needs and technologies, providing flexible solutions in a dynamic environment.",
    image: "/Agile.png",
    icon: agileIcon,
  },
  {
    title: "Collaboration",
    text: "We build strong partnerships through teamwork, open communication, and shared commitment to success.",
    image: "/Collaborative.png",
    icon: collaborativeIcon,
  },
  {
    title: "Innovation",
    text: "We embrace emerging technologies and fresh ideas to deliver smarter, more efficient, and future-ready SAP solutions.",
    image: "/innovation.png",
    icon: innovationIcon,
  },
];


const CARD_HEIGHT = "h-[400px]";


const LOOP_CARDS = [...CARDS, ...CARDS];


const SPEED = 40;


const EYEBROW =
  "!m-0 !text-[12px] md:!text-[13px] !font-semibold uppercase !tracking-[2px] !text-green-700";
const H2 =
  "!mb-0 !mt-3 !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] !text-[#062B1A] md:!text-[38px] lg:!text-[42px]";
const BODY = "!m-0 !text-[15px] !leading-[1.8] md:!text-[17px]";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const paused = hovered || focused || touching;
  
  const holdUntil = useRef(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const slide = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track || track.children.length <= CARDS.length) return;

    const items = track.children as HTMLCollectionOf<HTMLElement>;
    const step = items[1].offsetLeft - items[0].offsetLeft;
    const loopWidth = items[CARDS.length].offsetLeft - items[0].offsetLeft;

   
    if (direction === 1 && track.scrollLeft >= loopWidth - 2) {
      track.scrollLeft -= loopWidth;
    } else if (direction === -1 && track.scrollLeft < step - 2) {
      track.scrollLeft += loopWidth;
    }

    holdUntil.current = performance.now() + 900;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };


  useEffect(() => {
    const track = trackRef.current;
    if (!track || !seen || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = performance.now();
    let position = track.scrollLeft; 

    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;


      if (now < holdUntil.current || Math.abs(track.scrollLeft - position) > 2) {
        position = track.scrollLeft;
      }

      if (now >= holdUntil.current) {
        const items = track.children as HTMLCollectionOf<HTMLElement>;
        const loopWidth = items[CARDS.length].offsetLeft - items[0].offsetLeft;

        position += (SPEED * elapsed) / 1000;
        if (position >= loopWidth) position -= loopWidth;
        track.scrollLeft = position;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, paused]);

  const release = () => {
    holdUntil.current = performance.now() + 1500;
    setTouching(false);
  };

  const arrow = "grid h-10 w-10 place-items-center rounded-full border border-[#062B1A]/20 transition hover:bg-[#062B1A] hover:text-white";

  return (
    <section ref={sectionRef} id="about" className="bg-white py-16 font-['Manrope',sans-serif] text-[#062B1A] lg:py-24">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');`}</style>

      <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10">

        <div>
          <p className={EYEBROW}>Our Philosophy</p>
          <h2 className={H2}>
            Empowering
            <br />
            businesses to thrive
          </h2>
          {/* Line thuna */}
          <div aria-hidden="true" className="mt-5 flex gap-1">
            <span className="h-px w-8 bg-[#062B1A]/30" />
            <span className="h-px w-8 bg-[#4CAF50]" />
            <span className="h-px w-8 bg-[#062B1A]/30" />
          </div>
        </div>

        <div className="mt-8">
          <Quote size={32} fill="currentColor" className="text-[#A7E36B]" />
          <div className="mt-4 grid gap-5 lg:grid-cols-2 lg:gap-10">
            <p className={`${BODY} !text-gray-600`}>
              <strong className="font-semibold text-[#062B1A]">
                At SPRING Consultancy, we believe technology is about empowering people,
                streamlining processes, and driving meaningful business transformation.
              </strong>{" "}
              We bridge business needs with SAP excellence through reliable, intelligent,
              and adaptable solutions.
            </p>
            <p className={`${BODY} !text-gray-600`}>
              As a trusted technology partner, we are committed to delivering lasting value
              through expertise, integrity, and innovation, helping businesses achieve
              greater efficiency and sustainable growth in Sri Lanka and beyond.
              <span className="mt-3 block font-semibold text-[#062B1A]">
                SPRING Consultancy Pvt Ltd
              </span>
            </p>
          </div>
        </div>

        <h3 className="!m-0 !mt-14 !font-['Manrope',sans-serif] !text-[24px] !font-semibold !leading-[1.3] !text-[#062B1A] md:!text-[28px]">
          Our Values
        </h3>

        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
          onTouchStart={() => setTouching(true)}
          onTouchEnd={release}
          onTouchCancel={release}
          onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
        >
          <ul
            ref={trackRef}
            className="!m-0 !mt-6 flex !list-none items-start gap-5 overflow-x-auto !p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {LOOP_CARDS.map((card, i) => (
              <li
                key={i}
                aria-hidden={i >= CARDS.length}
                style={{ transitionDelay: `${(i % CARDS.length) * 100}ms` }}
                className={`w-[80%] shrink-0 transition-all duration-1000 ease-out motion-reduce:transition-none sm:w-[360px] ${CARD_HEIGHT} ${
                  seen ? "translate-x-0 opacity-100" : "translate-x-24 opacity-0"
                }`}
              >
                <div className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-[#062B1A] p-7 text-white">
                  {/* Background photo */}
                  <div
                    aria-hidden="true"
                    style={{ backgroundImage: `url("${encodeURI(card.image)}")` }}
                    className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none"
                  />
                  <div className="absolute inset-0 -z-10 bg-[#04180E]/60" />

                  <span className="grid h-14 w-14 place-items-center rounded-xl bg-white/15 backdrop-blur-md">
                    <img src={card.icon} alt="" className="h-8 w-8 object-contain brightness-0 invert" />
                  </span>

                  <div>
                    <h3 className="!m-0 !font-['Manrope',sans-serif] !text-[22px] !font-semibold !leading-[1.3] !text-white">
                      {card.title}
                    </h3>
                    <p className="!m-0 !mt-3 !text-[15px] !leading-[1.75] !text-white/85">
                      {card.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-end gap-3">
            <button type="button" onClick={() => slide(-1)} aria-label="Previous" className={arrow}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => slide(1)} aria-label="Next" className={arrow}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}