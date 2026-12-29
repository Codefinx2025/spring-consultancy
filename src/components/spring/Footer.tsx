import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegram, FaYoutube } from "react-icons/fa6";

const EMAIL = "info@spring-consultancy.com";
const PHONE = "+94 77 11 35412";
const ADDRESS = "No 290K, Wimal Perera Road, Kesbewa, Piliyandala";
const LOGO = "/Logo.png"; // public/logo.png

const columns = [
  {
    title: "Our Services",
    links: [
      { label: "SAP Engagements", to: "/services" },
      { label: "SAP Support Services", to: "/services" },
      { label: "Resource Deployment", to: "/services" },
      { label: "Training and Development", to: "/services" },
    ],
  },
  {
    title: "Industries Served",
    links: [
      { label: "Manufacturing", to: "/industries" },
      { label: "Retail & Consumer Goods", to: "/industries" },
      { label: "Healthcare", to: "/industries" },
      { label: "Finance", to: "/industries" },
      { label: "Telecommunications", to: "/industries" },
      { label: "Public Sector", to: "/industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Review", to: "/review" },
      { label: "Insights", to: "/insights" },
      { label: "Career", to: "/career" },
    ],
  },
];

// "#" wenuwata aththa social media links danna
const socials = [
  { label: "Facebook", icon: FaFacebookF, href: "#" },
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://www.linkedin.com/in/spring-consultancy" },
  { label: "YouTube", icon: FaYoutube, href: "#" },
  { label: "Telegram", icon: FaTelegram, href: "#" },
  { label: "Instagram", icon: FaInstagram, href: "#" },
];

const headingClass =
  "!m-0 !mb-5 !font-['Manrope',sans-serif] !text-base !font-semibold !text-[#062B1A]";
const linkClass = "!text-[#4B5B52] transition hover:!text-[#0B5A34]";

export function Footer() {
  return (
    <footer className="bg-[#EEF5EF] pt-20 font-['Manrope',sans-serif] text-[#062B1A]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap');`}</style>

      <div className="w-full">
        {/* Sudu footer card: screen eke full width */}
        <div className="-mt-20 w-full border-t border-[#062B1A]/10 bg-white shadow-[0_20px_60px_rgba(6,43,26,0.1)]">
          <div className="mx-auto grid w-full max-w-[1575px] gap-10 px-6 pb-12 pt-32 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.1fr_0.7fr_1.3fr] lg:px-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link to="/" className="inline-block">
                <img src={LOGO} alt="Spring Consultancy" className="h-24 w-auto" />
              </Link>
              <p className="!mb-0 !mt-4 max-w-[44ch] !text-sm !leading-relaxed !text-[#4B5B52]">
                To be the leading SAP consultancy in Sri Lanka, recognized for our commitment to
                excellence, innovation, and customer-centric approach.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full bg-[#062B1A] !text-white transition hover:bg-[#0B5A34]"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className={headingClass}>{column.title}</h3>
                <ul className="!m-0 flex !list-none flex-col gap-3 !p-0">
                  {column.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className={linkClass}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h3 className={headingClass}>Contact</h3>
              <ul className="!m-0 flex !list-none flex-col gap-4 !p-0">
                <li className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 shrink-0 text-[#0B5A34]" />
                  <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={linkClass}>{PHONE}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="mt-1 shrink-0 text-[#0B5A34]" />
                  <a href={`mailto:${EMAIL}`} className={`min-w-0 [overflow-wrap:anywhere] ${linkClass}`}>{EMAIL}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0 text-[#0B5A34]" />
                  <span className="text-[#4B5B52]">{ADDRESS}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#062B1A]/10">
            <div className="mx-auto flex w-full max-w-[1575px] flex-col items-center gap-3 px-6 pb-24 pt-6 lg:flex-row lg:justify-between lg:py-6 lg:pl-10 lg:pr-24">
              <p className="!m-0 text-center !text-sm !text-[#4B5B52]">
                © {new Date().getFullYear()} SPRING Consultancy Pvt. Ltd. All rights reserved.
              </p>
              <p className="!m-0 text-center !text-sm !text-[#4B5B52]">
                Developed by{" "}
                <a
                  href="https://vextralink.com/"
                  target="_blank"
                  rel="noopener"
                  className="font-semibold !text-[#0B5A34] transition hover:!text-[#062B1A] hover:underline"
                >
                  Vextralink
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}