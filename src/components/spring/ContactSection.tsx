import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

const EMAIL = "info@spring-consultancy.com";
const PHONE = "+94 77 113 5412";
const ADDRESS = "No 290K, Wimal Perera Road, Kesbewa, Piliyandala";

// Typography system (anith sections wala ekama)
const EYEBROW =
  "!m-0 !text-[12px] md:!text-[13px] !font-semibold uppercase !tracking-[2px] !text-green-700";
const H2 =
  "!mb-4 !mt-3 !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] !text-[#062B1A] md:!text-[38px] lg:!text-[42px]";
const H3 =
  "!m-0 !font-['Manrope',sans-serif] !text-[20px] !font-semibold !leading-[1.3] !tracking-[-0.3px] !text-[#062B1A] md:!text-[24px]";
const fieldClass =
  "w-full rounded-[6px] border border-[#0B5A34]/30 bg-white px-4 py-3 text-[15px] md:text-[16px] text-[#062B1A] outline-none transition placeholder:text-[#4B5B52]/70 focus:border-[#0B5A34] focus:ring-2 focus:ring-[#A7E36B]";

// Animation: wenas wena welawa saha easing
const MOVE =
  "transition-[transform,translate,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none";

// Element eka screen ekata awama true, sampurnayen eliyata giyama false.
// Ethakota ayeth enakota animation eka ayeth wenawa
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.25) setSeen(true);
        else if (!entry.isIntersecting) setSeen(false);
      },
      { threshold: [0, 0.25] }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return [ref, seen] as const;
}

export default function Contact() {
  const [opened, setOpened] = useState(false);
 
  const [infoRef, infoSeen] = useReveal();
  const [formRef, formSeen] = useReveal();

  
  const fromLeft = `${MOVE} duration-1000 ${infoSeen ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"}`;


  const sendMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${data.get("subject")}`);
    const body = encodeURIComponent(
      `${data.get("message")}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  const details = [
    { icon: MapPin, text: ADDRESS, note: "Welcome to Our Office" },
    { icon: Phone, text: PHONE, note: "Mon to Fri 9am to 6pm", href: `tel:${PHONE.replace(/\s/g, "")}` },
    { icon: Mail, text: EMAIL, note: "Send us your query anytime!", href: `mailto:${EMAIL}` },
  ];

  return (
   
    <section
      id="contact"
      className="section services-section relative isolate overflow-hidden !py-16 lg:!py-28 font-['Manrope',sans-serif]"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap');`}</style>

  
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-[#0B5A34]" />

      {/* Form column eka 1.5fr, details column  1fr */}
      <div className="mx-auto grid w-full max-w-[1360px] items-start gap-14 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20 lg:px-10">
        {/* Wam paththa: Get in touch */}
        <div ref={infoRef}>
          <div className={fromLeft}>
            <p className={EYEBROW}>Contact Us</p>
            <h2 className={H2}>Get in Touch</h2>
            {/* Line thuna */}
            <div aria-hidden="true" className="mb-4 flex gap-1">
              <span className="h-px w-8 bg-[#062B1A]/30" />
              <span className="h-px w-8 bg-[#4CAF50]" />
              <span className="h-px w-8 bg-[#062B1A]/30" />
            </div>
            <p className="!m-0 max-w-[650px] !text-[15px] md:!text-[17px] !leading-[1.8] !text-[#4B5B52]">
              Have a question about SAP engagements, support, resources or training? Send us a
              message or contact us directly.
            </p>
          </div>

          <ul className="!m-0 !mt-8 flex !list-none flex-col gap-6 !p-0">
            {details.map(({ icon: Icon, text, note, href }, i) => (
              <li
                key={text}
                style={{ transitionDelay: infoSeen ? `${200 + i * 150}ms` : "0ms" }}
                className={`flex items-start gap-5 ${fromLeft}`}
              >
                <Icon size={22} className="shrink-0 text-[#5DB752]" />
                <div className="min-w-0 text-[15px] leading-relaxed md:text-[16px] [overflow-wrap:anywhere]">
                  {href ? (
                    <a href={href} className="!text-[#4B5B52] hover:!text-[#0B5A34]">
                      {text}
                    </a>
                  ) : (
                    <span className="text-[#4B5B52]">{text}</span>
                  )}
                  <span className="block text-[13px] text-[#062B1A] md:text-[14px]">{note}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

      
        <div ref={formRef}>
          <form
            onSubmit={sendMessage}
            className={`flex flex-col gap-5 rounded-[6px] bg-white p-8 shadow-[0_20px_60px_rgba(6,43,26,0.18)] sm:p-12 delay-200 duration-[1400ms] ${MOVE} ${
              formSeen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
            }`}
          >
            <h3 className={H3}>Say Something</h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <input name="name" required aria-label="Your name" placeholder="Enter your name" className={fieldClass} />
              <input name="email" type="email" required aria-label="Your email" placeholder="Email" className={fieldClass} />
            </div>
            <input name="subject" required aria-label="Subject" placeholder="Enter Subject" className={fieldClass} />
            <textarea name="message" required rows={7} aria-label="Message" placeholder="Enter Message" className={`resize-y ${fieldClass}`} />
            <button
              type="submit"
              className="rounded-[6px] bg-[#A7E36B] py-3.5 text-[14px] font-semibold uppercase tracking-widest text-[#062B1A] transition hover:bg-[#062B1A] hover:text-white"
            >
              Send
            </button>
            {opened && (
              <p role="status" className="!m-0 !text-[14px] !text-[#4B5B52]">
                Your email app should open. Press send there to deliver the message.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}