import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-50 grid !m-0 !h-12 !w-12 !min-w-0 place-items-center !rounded-full !p-0 bg-[#0B5A34] text-white shadow-lg ring-2 ring-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#062B1A] ${
        visible ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
}