import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    num: "01",
    title: "It's Been Awful",
    sub: "Editorial zine · Isaiah Rashad · 2026",
    href: "/its-been-awful",
  },
  {
    num: "02",
    title: "Lethal Dose Studios",
    sub: "Coming soon",
    href: "#",
  },
];

const SOCIALS = [
  { label: "X / Twitter", handle: "@lethaldoseofai", href: "https://x.com/lethaldoseofai" },
  { label: "Instagram", handle: "@porterlaforce", href: "https://instagram.com/porterlaforce" },
  { label: "GitHub", handle: "lethaldosestudios", href: "https://github.com/lethaldosestudios" },
];

export default function Home() {
  const [time, setTime] = useState<string>("");
  const [cursor, setCursor] = useState({ x: -100, y: -100, hovering: false });
  const heroRef = useRef<HTMLHeadingElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const ny = now.toLocaleTimeString("en-US", {
        timeZone: "America/New_York",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(ny);
    };
    tick();
    const id = window.setInterval(tick, 30_000);

    // Cursor follower
    const onMove = (e: MouseEvent) => {
      setCursor({
        x: e.clientX,
        y: e.clientY,
        hovering: !!(e.target as HTMLElement)?.closest(
          'a, button, [role="button"]'
        ),
      });
    };
    window.addEventListener("mousemove", onMove);

    // Scroll tracking (for hero parallax)
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Hero 3D tilt (cursor-driven)
    const onHeroMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2); // -1..1
      const dy = (e.clientY - cy) / (rect.height / 2); // -1..1
      setTilt({ rx: -dy * 4, ry: dx * 4 });
    };
    window.addEventListener("mousemove", onHeroMove);

    // Reveal-on-scroll via IntersectionObserver
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => io.observe(el));

    // Subtle grain drift
    const grain = document.querySelector<HTMLDivElement>("[data-grain]");
    let grainFrame = 0;
    const drift = () => {
      if (grain) {
        const x = (grainFrame * 0.3) % 200;
        const y = (grainFrame * 0.2) % 200;
        grain.style.backgroundPosition = `-${x}px -${y}px`;
        grainFrame += 1;
      }
      requestAnimationFrame(drift);
    };
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReduced && grain) requestAnimationFrame(drift);

    return () => {
      window.clearInterval(id);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", onHeroMove);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#0a0a0a] text-zinc-200 selection:bg-white selection:text-black"
      style={{
        fontFamily:
          "'Bebas Neue', 'Arial Narrow', 'Impact', 'Helvetica Neue', sans-serif",
      }}
    >
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
          .cursor-dot, [data-grain] { display: none !important; }
        }

        /* Custom cursor */
        .cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #f5f5f4;
          mix-blend-mode: difference;
          pointer-events: none;
          z-index: 100;
          transform: translate3d(-100px, -100px, 0);
          transition: width 200ms cubic-bezier(0.22, 1, 0.36, 1),
                      height 200ms cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 200ms ease;
          will-change: transform;
        }
        .cursor-dot.is-hovering {
          width: 32px; height: 32px;
          margin: -12px;
        }

        /* Top strip slide-in */
        .top-strip { animation: slideDown 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }

        /* Hero char stagger */
        .hero-line { display: block; overflow: hidden; }
        .hero-line-inner {
          display: inline-block;
          animation: charUp 900ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-line-1 .hero-line-inner { animation-delay: 200ms; }
        .hero-line-2 .hero-line-inner { animation-delay: 350ms; }
        @keyframes charUp {
          from { transform: translateY(110%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        .hero-sub {
          animation: fadeIn 800ms ease 700ms both;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Hero text glow on hover */
        .hero-title {
          transition: text-shadow 400ms ease;
        }
        .hero-title:hover {
          text-shadow: 0 0 40px rgba(255,255,255,0.08);
        }

        /* Project row hover */
        .proj-row {
          position: relative;
          transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1),
                      color 300ms ease;
        }
        .proj-row::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .proj-row:hover::after { transform: scaleX(1); }
        .proj-row:hover { transform: translateX(6px); }
        .proj-arrow {
          display: inline-block;
          transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 300ms ease;
        }
        .proj-row:hover .proj-arrow { transform: translateX(8px); }

        /* Reveal-on-scroll */
        [data-reveal] {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
                      transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-reveal].is-in {
          opacity: 1;
          transform: translateY(0);
        }
        [data-reveal-delay="1"].is-in { transition-delay: 80ms; }
        [data-reveal-delay="2"].is-in { transition-delay: 160ms; }
        [data-reveal-delay="3"].is-in { transition-delay: 240ms; }
        [data-reveal-delay="4"].is-in { transition-delay: 320ms; }
        [data-reveal-delay="5"].is-in { transition-delay: 400ms; }
        [data-reveal-delay="6"].is-in { transition-delay: 480ms; }
      `}</style>

      {/* Custom cursor */}
      <div
        aria-hidden="true"
        className={`cursor-dot ${cursor.hovering ? "is-hovering" : ""}`}
        style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
      />

      {/* Grain overlay (SVG fractal noise, full-screen, fixed) */}
      <div
        aria-hidden="true"
        data-grain
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          opacity: 0.18,
          mixBlendMode: "overlay",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Subtle vignette + scanline grit */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Top meta strip */}
      <header className="top-strip relative z-10 flex items-center justify-between px-6 pt-6 text-[10px] uppercase tracking-[0.3em] text-zinc-500 sm:px-10 sm:pt-8">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span>Available · Q3 2026</span>
        </div>
        <div className="hidden sm:block">
          <span>Louisville · {time || "--:--"} ET</span>
        </div>
        <div>
          <span className="text-zinc-400">v0.1 — draft</span>
        </div>
      </header>

      {/* HERO */}
      <section className="relative z-10 flex min-h-[88vh] flex-col justify-end px-6 pb-12 pt-24 sm:px-10 sm:pb-20 sm:pt-32">
        <div
          className="max-w-[1800px]"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${scrollY * -0.15}px)`,
            transformStyle: "preserve-3d",
            transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          <h1
            ref={heroRef}
            className="hero-title font-black leading-[0.82] tracking-[-0.04em] text-zinc-100"
            style={{
              fontSize: "clamp(4rem, 18vw, 22rem)",
              textShadow: "0 2px 0 rgba(255,255,255,0.04)",
            }}
          >
            <span className="hero-line hero-line-1">
              <span className="hero-line-inner">PORTER</span>
            </span>
            <span className="hero-line hero-line-2">
              <span className="hero-line-inner">LAFORCE</span>
            </span>
          </h1>

          <div className="hero-sub mt-8 flex flex-col gap-1 sm:mt-10">
            <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 sm:text-xs">
              Designer · Builder · Lethal Dose Studios
            </p>
            <p className="max-w-md text-[11px] uppercase tracking-[0.25em] text-zinc-600 sm:text-xs">
              Interfaces, systems, and editorial for the loud and the deliberate.
            </p>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div
        data-reveal
        className="relative z-10 mx-6 border-t border-zinc-900 sm:mx-10"
      />

      {/* PROJECTS */}
      <section className="relative z-10 px-6 py-20 sm:px-10 sm:py-32">
        <div
          data-reveal
          className="mb-12 flex items-baseline justify-between sm:mb-16"
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 sm:text-xs">
            Selected Work
          </h2>
          <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-700">
            02 / live
          </span>
        </div>

        <ul className="divide-y divide-zinc-900 border-y border-zinc-900">
          {PROJECTS.map((p, i) => {
            const isLive = p.href !== "#";
            return (
              <li
                key={p.num}
                data-reveal
                data-reveal-delay={Math.min(i + 1, 6)}
              >
                <a
                  href={p.href}
                  aria-disabled={!isLive}
                  onClick={(e) => {
                    if (!isLive) e.preventDefault();
                  }}
                  className={`proj-row flex items-baseline justify-between gap-6 py-6 sm:py-8 ${
                    isLive
                      ? "hover:text-white"
                      : "cursor-not-allowed text-zinc-700"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-8">
                    <span className="w-8 shrink-0 text-[10px] uppercase tracking-[0.3em] text-zinc-600 sm:w-12 sm:text-xs">
                      {p.num}
                    </span>
                    <span
                      className="truncate font-black leading-none tracking-[-0.02em]"
                      style={{
                        fontSize: "clamp(1.75rem, 6vw, 4.5rem)",
                      }}
                    >
                      {p.title}
                    </span>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 sm:text-xs">
                      {p.sub}
                    </p>
                  </div>
                  <span
                    className={`proj-arrow shrink-0 text-2xl sm:text-3xl ${
                      isLive
                        ? "text-zinc-600 group-hover:text-white"
                        : "text-zinc-800"
                    }`}
                    aria-hidden="true"
                  >
                    {isLive ? "↗" : "·"}
                  </span>
                </a>
                <p className="-mt-3 pb-2 pl-12 text-[10px] uppercase tracking-[0.25em] text-zinc-600 sm:hidden sm:pl-20">
                  {p.sub}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ABOUT + SOCIALS */}
      <section className="relative z-10 grid grid-cols-1 gap-12 px-6 pb-24 sm:px-10 md:grid-cols-3 md:gap-16 sm:pb-32">
        <div data-reveal className="md:col-span-2">
          <h2 className="mb-6 text-[10px] uppercase tracking-[0.4em] text-zinc-500 sm:text-xs">
            About
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            I build design systems, editorial sites, and operational tools.
            Currently in Louisville, working through Lethal Dose Studios — a
            concept for a louder, more deliberate practice. If you want to
            collaborate or just want to say hi, the inquiry form is live.
          </p>
        </div>

        <div data-reveal data-reveal-delay="2">
          <h2 className="mb-6 text-[10px] uppercase tracking-[0.4em] text-zinc-500 sm:text-xs">
            Elsewhere
          </h2>
          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 border-b border-zinc-900 py-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <span className="text-[11px] uppercase tracking-[0.3em] text-zinc-500 group-hover:text-zinc-400">
                    {s.label}
                  </span>
                  <span className="truncate text-sm sm:text-base">
                    {s.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        data-reveal
        className="relative z-10 flex flex-col gap-2 border-t border-zinc-900 px-6 py-6 text-[10px] uppercase tracking-[0.3em] text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-10"
      >
        <span>© 2026 Porter Laforce</span>
        <span>Built on Zo · No tracking · No cookies</span>
      </footer>
    </div>
  );
}

