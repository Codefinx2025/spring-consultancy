import { useEffect, useRef, useState } from "react";
import { X, Clock } from "lucide-react";

// Typography system 
const EYEBROW =
  "!m-0 !text-[12px] md:!text-[13px] !font-semibold uppercase !tracking-[2px]";
const H2 =
  "!mb-4 !mt-3 !font-['Manrope',sans-serif] !text-[30px] !font-semibold !leading-[1.15] !tracking-[-1.2px] md:!text-[38px] lg:!text-[42px]";
const BODY =
  "!m-0 max-w-[650px] !font-['Manrope',sans-serif] !text-[15px] !leading-[1.8] md:!text-[17px]";

// public/blogsection.png
const BACKGROUND = "/blogsection.png";

// Images: public/blog1.png - public/blog6.png (order ekata)
const POSTS = [
  {
    tag: "SAP Success",
    title: "SAP Success with SPRING Consultancy",
    excerpt: "We do more than implement SAP. We help your business grow and succeed in the digital world.",
    content:
      "At SPRING Consultancy Pvt. Ltd., we do more than just implement SAP—we help your business grow and succeed in the digital world. From handling critical SAP projects and change requests to offering full support services, we deliver tailored SAP solutions that improve your processes, boost efficiency, and support long-term growth.",
    image: "/blog1.png",
  },
  {
    tag: "Why SPRING",
    title: "Why Choose SPRING for SAP?",
    excerpt: "In a fast-changing business world, you need a partner who understands your needs.",
    content:
      "In a fast-changing business world, you need a partner who understands your needs. SPRING Consultancy works closely with you to offer SAP solutions that don’t just fix problems but create new opportunities. From the first consultation to post-go-live support, our expert team ensures you get the most from your SAP system.",
    image: "/blog2.png",
  },
  {
    tag: "SAP Journey",
    title: "Your SAP Journey Made Simple",
    excerpt: "SAP can be complex, but with SPRING, it’s made simple.",
    content:
      "SAP can be complex, but with SPRING, it’s made simple. Our team has deep knowledge of all SAP modules and helps you align systems with your goals. Whether it’s improving supply chains, customer service, or data insights—we guide you every step of the way.",
    image: "/blog3.png",
  },
  {
    tag: "Support",
    title: "Ongoing SAP Support for Continued Growth",
    excerpt: "Our work doesn’t stop after implementation.",
    content:
      "Our work doesn’t stop after implementation. We provide reliable and proactive SAP support to keep your systems running smoothly. With SPRING, your SAP environment stays optimized and ready for your evolving business needs—so you can focus on what matters most.",
    image: "/blog4.png",
  },
  {
    tag: "Innovation",
    title: "Innovate and Stay Ahead with SPRING",
    excerpt: "The future is digital, and SAP is key to staying competitive.",
    content:
      "The future is digital, and SAP is key to staying competitive. At SPRING, we bring you the latest SAP technologies to keep your business efficient today and ready for tomorrow. Partner with us to lead in your industry and future-proof your success.",
    image: "/blog5.png",
  },
  {
    tag: "Training",
    title: "Empower Your Team to Get More from SAP",
    excerpt: "A great SAP system delivers its value when your people use it with confidence.",
    content:
      "A great SAP system delivers its value when your people use it with confidence. SPRING Consultancy offers training and development shaped around the way your teams actually work. With practical, role-based guidance, your users can handle daily tasks more easily, reduce avoidable errors and make better use of the system you have invested in.",
    image: "/blog6.png",
  },
];

type Post = (typeof POSTS)[number];

export function BlogSection() {
  const [selected, setSelected] = useState<Post | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  return (
    
    <section
      id="blog"
      className="relative isolate py-16 font-['Manrope',sans-serif] [clip-path:inset(0)] lg:py-20"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap');`}</style>

      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[#062B1A] bg-cover bg-center"
        style={{ backgroundImage: `url("${BACKGROUND}")` }}
      >
        {/* background overlay: /40 wenas karala andura adu wadi karanna */}
        <div className="absolute inset-0 bg-[#06120C]/40" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-6 lg:px-10">
       <header className="grid items-end gap-6 md:grid-cols-2 md:gap-10">
          <div>
            <p className={`${EYEBROW} !text-[#A7E36B]`}>Insights that move you forward</p>
            <h2 className={`${H2} !text-white`}>
              Featured
              <br />
              Blog Posts.
            </h2>
            {/* Line thuna */}
            <div aria-hidden="true" className="mt-5 flex gap-1">
              <span className="h-px w-8 bg-white/60" />
              <span className="h-px w-8 bg-[#4CAF50]" />
              <span className="h-px w-8 bg-white/60" />
            </div>
          </div>
          <p className={`${BODY} !text-white/90 md:!mb-4`}>
            From implementation to continuous improvement, we meet you where your business
            needs us.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {POSTS.map((post, i) => (
            <article
              key={post.title}
             className="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-3xl bg-[#062B1A] p-5"
            >
              <img
                src={post.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />
              {/* text eka kiyawanna puluwan wenna yata andura */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

              <span
                className={`absolute left-5 top-5 rounded-sm px-2.5 py-1 text-[12px] font-semibold ${
                  [0, 3, 4].includes(i) ? "bg-[#2E8B47] text-white" : "bg-[#E5AE22] text-[#1F1600]"
                }`}
              >
                {post.tag}
              </span>

              <div className="relative">
                <h3 className="!m-0 line-clamp-1 !font-['Manrope',sans-serif] !text-[18px] !font-semibold !leading-snug !text-white">
                  {post.title}
                </h3>
                {/* Card sub heading: Manrope 400, 14px mobile / 15px desktop */}
                <p className="!m-0 !mt-2 line-clamp-2 !font-['Manrope',sans-serif] !text-[14px] !font-normal !leading-relaxed !text-white/90 md:!text-[15px]">
                  {post.excerpt}
                </p>

                <div className="mt-4 flex items-center justify-between text-[12px] font-semibold text-white/80">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-[#0B5A34]">S</span>
                    SPRING Consultancy
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} /> 1 min read
                  </span>
                </div>
              </div>

       
              <button
                type="button"
                onClick={() => setSelected(post)}
                aria-label={`Read article: ${post.title}`}
               className="absolute inset-0 z-10 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              />
            </article>
          ))}
        </div>
      </div>

      {/* Full article popup */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        aria-labelledby="blog-dialog-title"
        className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-[640px] overflow-y-auto rounded-3xl bg-white p-0 backdrop:bg-[#04180E]/70 backdrop:backdrop-blur-sm"
      >
        {selected && (
          <article className="relative">
            <img
              src={selected.image}
              alt=""
              className={`h-56 w-full ${selected.image === "/blog3.png" ? "object-contain" : "object-cover"}`}
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close article"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-[#062B1A]"
            >
              <X size={20} />
            </button>
            <div className="p-6 md:p-9">
              <span className="text-[13px] font-semibold text-[#0B5A34]">
                {selected.tag}
              </span>
              <h4
                id="blog-dialog-title"
                className="!m-0 !mt-2 !font-['Manrope',sans-serif] !text-[20px] !font-semibold !leading-snug !text-[#062B1A] md:!text-[24px]"
              >
                {selected.title}
              </h4>
              <p className="!m-0 !mt-4 !font-['Manrope',sans-serif] !text-[15px] !font-normal !leading-[1.8] !text-[#4B5B52] md:!text-[16px]">
                {selected.content}
              </p>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}