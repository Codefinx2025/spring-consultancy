import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";



type Consultant = { role: string; image: string };



// Local team image from public folder


// public folder eke team photos
const functional: Consultant[] = [
  { role: "SAP EWM Consultant", image: "/team5.png" },
   { role: "SAP ABAP Consultant", image: "/team11.png" },
   { role: "SAP SD Consultant", image: "/team4.png" },
   { role: "SAP HCM/SF Consultant", image: "/team9.png" },
  { role: "SAP FI Consultant", image: "/team1.png" },
 { role: "SAP PM Consultant", image: "/team8.png" },
  { role: "SAP CO Consultant", image: "/team2.png" },
 
  { role: "SAP PP Consultant", image: "/team6.png" },
  
  
  

  { role: "SAP QM Consultant", image: "/team7.png" },
  

];

const technical: Consultant[] = [
  { role: "SAP MM Consultant", image: "/team3.png" },
  { role: "SAP ABAP Consultant", image: "/team10.png" },
  
];

// Typography system 
const EYEBROW =
  "!m-0 !text-[12px] md:!text-[13px] !font-semibold uppercase !tracking-[2px] !text-green-700";
const H2 =
  "!mb-0 !mt-3 !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] !text-[#062B1A] md:!text-[38px] lg:!text-[42px]";
const BODY =
  "!mx-auto !mb-0 !mt-3 max-w-[650px] !text-[15px] !leading-[1.8] !text-gray-600 md:!text-[17px]";
const ARROW =
  "grid h-10 w-10 place-items-center rounded-full border border-[#062B1A]/20 text-[#062B1A] transition hover:bg-[#062B1A] hover:text-white disabled:pointer-events-none disabled:opacity-30";

function ConsultantSlider({ items, bg }: { items: Consultant[]; bg: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const curve = `radial-gradient(circle at top left, transparent calc(1.25rem - 0.5px), ${bg} 1.25rem)`;

  const updateEdge = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, []);

  const slide = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <>
      <ul
        ref={trackRef}
        onScroll={updateEdge}
        className="!m-0 !mt-8 flex !list-none [justify-content:safe_center] snap-x snap-mandatory gap-5 overflow-x-auto !p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((c) => (
          <li
            key={c.role}
            className="w-[75%] max-w-[260px] shrink-0 snap-start sm:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-5rem)/5)]"
          >
            <div className="relative aspect-[5/6] overflow-hidden rounded-[22px] bg-[#DDE5DF]">
              <img src={c.image} alt={c.role} loading="lazy" className="h-full w-full object-cover object-top" />

      
              <span style={{ backgroundColor: bg }} className="absolute bottom-0 right-0 h-[3.5rem] w-[3.5rem] rounded-tl-[1.25rem]" />
              <span style={{ background: curve }} className="absolute bottom-[3.5rem] right-0 h-5 w-5" />
              <span style={{ background: curve }} className="absolute bottom-0 right-[3.5rem] h-5 w-5" />

              <Link
                to="/contact"
                aria-label={`Contact our ${c.role}`}
                className="group absolute bottom-0 right-0 grid h-[2.75rem] w-[2.75rem] place-items-center rounded-full bg-[#062B1A] !text-white transition hover:bg-[#0B5A34]"
              >
                <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
              </Link>
            </div>

            <h3 className="!m-0 !mt-3 !font-['Manrope',sans-serif] !text-[16px] !font-semibold !leading-[1.3] !text-[#062B1A] md:!text-[18px]">
              {c.role}
            </h3>
          </li>
        ))}
      </ul>

      {!(edge.start && edge.end) && (
        <div className="mt-5 flex justify-center gap-3">
          <button type="button" onClick={() => slide(-1)} disabled={edge.start} aria-label="Previous consultants" className={ARROW}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => slide(1)} disabled={edge.end} aria-label="Next consultants" className={ARROW}>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </>
  );
}

  export function TeamSection() {
    const sectionRef = useRef<HTMLElement>(null);
    
    const [bg, setBg] = useState("#FFFFFF");

    useLayoutEffect(() => {
      let el: HTMLElement | null = sectionRef.current;
      while (el) {
        const color = getComputedStyle(el).backgroundColor;
        if (color !== "transparent" && color !== "rgba(0, 0, 0, 0)") {
          setBg(color);
          return;
        }
        el = el.parentElement;
      }
    }, []);

    return (
    <section
    ref={sectionRef}
    id="team"
    className="section services-section !bg-white !bg-none !py-16 font-['Manrope',sans-serif] text-[#062B1A] lg:!py-20"
  >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');`}</style>
      <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className={EYEBROW}>Our Team</p>
          <h2 className={H2}>Functional Consultants</h2>
          {/* Line thuna */}
          <div aria-hidden="true" className="mt-5 flex justify-center gap-1">
            <span className="h-px w-8 bg-[#062B1A]/30" />
            <span className="h-px w-8 bg-[#4CAF50]" />
            <span className="h-px w-8 bg-[#062B1A]/30" />
          </div>
          <p className={BODY}>
            Our experienced consultants bring strategic insight, industry expertise and
            practical SAP solutions to help your business succeed.
          </p>
        </div>
        <ConsultantSlider items={functional} bg={bg} />

        <div className="mx-auto mt-10 max-w-3xl text-center md:mt-12">
          <h2 className={H2}>Technical Consultants</h2>
          {/* Line thuna */}
          <div aria-hidden="true" className="mt-5 flex justify-center gap-1">
            <span className="h-px w-8 bg-[#062B1A]/30" />
            <span className="h-px w-8 bg-[#4CAF50]" />
            <span className="h-px w-8 bg-[#062B1A]/30" />
          </div>
          <p className={BODY}>
            Development and system expertise that keeps your SAP landscape reliable.
          </p>
        </div>
        <ConsultantSlider items={technical} bg={bg} />
      </div>
    </section>
  );
}