import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    num: "01",
    title: "It's Been Awful",
    sub: "Editorial zine · Isaiah Rashad · 2026",
    href: "/its-been-awful",
    accent: undefined,
  },
  {
    num: "02",
    title: "Lethal Dose Studios",
    sub: "Coming soon",
    href: "#",
    accent: undefined,
  },
  {
    num: "03",
    title: "Slabs Architecture",
    sub: "Systems overview · Shopify + Sanity pipeline",
    href: "/slabs-architecture",
    accent: undefined,
  },
  {
    num: "04",
    title: "Slabs Tasks",
    sub: "Live ops board · inventory sync",
    href: "/slabs-tasks",
    accent: undefined,
  },
  {
    num: "05",
    title: "Inquiries Dashboard",
    sub: "Private · client intake",
    href: "/inquiries-dashboard",
    accent: undefined,
  },
  {
    num: "06",
    title: "Inquiry Form",
    sub: "Public · start a project",
    href: "/inquiry",
    accent: undefined,
  },
];

const SOCIALS = [
  { label: "X / Twitter", handle: "@lethaldoseofai", href: "https://x.com/lethaldoseofai" },
  { label: "Instagram", handle: "@porterlaforce", href: "https://instagram.com/porterlaforce" },
  { label: "GitHub", handle: "lethaldosestudios", href: "https://github.com/lethaldosestudios" },
];

export default function HomeSandbox() {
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

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });

    const onHeroMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setTilt({ rx: -dy * 4, ry: dx * 4 });
    };
    window.addEventListener("mousemove", onHeroMove);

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
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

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
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      className="relative min-h-screen overflow-x-hidden selection:bg-white selection:text-black"
      style={{
        background: "var(--color-bg-deep)",
        color: "var(--color-text-secondary)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <style>{`
        /* ── Design Tokens ─────────────────────────────────────────── */
        :root {
          --neutral-0:   #FFFFFF;
          --neutral-50:  #F2F2F0;
          --neutral-100: #E0DED8;
          --neutral-200: #C2C0BA;
          --neutral-300: #9B9890;
          --neutral-400: #706E68;
          --neutral-500: #4A4845;
          --neutral-600: #343230;
          --neutral-700: #242220;
          --neutral-800: #1A1917;
          --neutral-900: #111110;
          --neutral-950: #0A0A09;
          --green-100: #D6E8D6;
          --green-200: #A8CFA8;
          --green-300: #78B078;
          --green-400: #4D9150;
          --green-500: #3A7A3D;
          --green-600: #2D6230;
          --green-700: #1F4721;
          --green-800: #163318;
          --green-900: #0D1F0E;
          --smoke-100: #F7F5F0;

          --color-bg:             var(--neutral-900);
          --color-bg-deep:        var(--neutral-950);
          --color-surface-1:      var(--neutral-800);
          --color-surface-2:      var(--neutral-700);
          --color-surface-3:      var(--neutral-600);
          --color-text-primary:   var(--neutral-50);
          --color-text-secondary: var(--neutral-200);
          --color-text-tertiary:  var(--neutral-300);
          --color-border:         var(--neutral-500);
          --color-border-subtle:  var(--neutral-600);
          --color-accent:         var(--green-500);
          --color-accent-hover:   var(--green-600);
          --color-focus:          var(--green-400);
          --font-sans: 'Space Grotesk', system-ui, sans-serif;
          --font-serif: 'PPEditorialNew', 'Georgia', 'Times New Roman', serif;
          --font-mono: 'JetBrains Mono', monospace;
          --font-display: 'Special Gothic Condensed One', 'Arial Narrow', 'Impact', sans-serif;

          /* Per-project accent hook — override per row via inline style */
          --color-accent-project: var(--color-accent);
        }

        /* ── Special Gothic Condensed One (Google Fonts) ───────────── */
        @import url('https://fonts.googleapis.com/css2?family=Special+Gothic+Condensed+One&display=swap');

        /* ── PP Editorial New (self-hosted, local route tokens) ─────── */
        @font-face {
          font-family: 'PPEditorialNew';
          src: url('/assets/fonts/PPEditorialNew-Ultralight.woff2') format('woff2');
          font-weight: 100;
          font-style: normal;
          font-display: swap;
        }
        @font-face {
          font-family: 'PPEditorialNew';
          src: url('/assets/fonts/PPEditorialNew-UltralightItalic.woff2') format('woff2');
          font-weight: 100;
          font-style: italic;
          font-display: swap;
        }

        /* ── Sandbox badge ──────────────────────────────────────────── */
        .sandbox-badge {
          position: fixed;
          bottom: 16px;
          right: 16px;
          z-index: 200;
          background: var(--color-surface-2);
          color: var(--color-text-tertiary);
          border: 1px solid var(--color-border-subtle);
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 4px;
          pointer-events: none;
          opacity: 0.8;
        }

        /* ── Reduced motion ─────────────────────────────────────────── */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
          .cursor-dot, [data-grain] { display: none !important; }
        }

        /* ── Custom cursor ──────────────────────────────────────────── */
        .cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--color-text-primary);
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

        /* ── Top strip ──────────────────────────────────────────────── */
        .top-strip { animation: slideDown 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }

        /* ── Hero ───────────────────────────────────────────────────── */
        .hero-line {
          display: block;
          overflow: hidden;
          padding-top: 0.18em;     /* absorb PP Editorial New ascender overshoot + i-dot */
          padding-bottom: 0.06em;  /* small bottom safety; animation translateY(110%) still hides below */
          margin-top: -0.18em;     /* visually cancel the top pad so layout reflow doesn't shift the hero */
        }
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
        .hero-sub { animation: fadeIn 800ms ease 700ms both; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-title { transition: text-shadow 400ms ease; }
        .hero-title:hover { text-shadow: 0 0 40px rgba(255,255,255,0.08); }

        /* ── Project rows ───────────────────────────────────────────── */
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
          background: var(--color-accent-project);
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

        /* ── Reveal on scroll ───────────────────────────────────────── */
        [data-reveal] {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 800ms cubic-bezier(0.22, 1, 0.36, 1),
                      transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        [data-reveal].is-in { opacity: 1; transform: translateY(0); }
        [data-reveal-delay="1"].is-in { transition-delay: 80ms; }
        [data-reveal-delay="2"].is-in { transition-delay: 160ms; }
        [data-reveal-delay="3"].is-in { transition-delay: 240ms; }
        [data-reveal-delay="4"].is-in { transition-delay: 320ms; }
        [data-reveal-delay="5"].is-in { transition-delay: 400ms; }
        [data-reveal-delay="6"].is-in { transition-delay: 480ms; }
      `}</style>

      {/* Sandbox badge */}
      <div aria-hidden="true" className="sandbox-badge">⚗ sandbox</div>

      {/* Custom cursor */}
      <div
        aria-hidden="true"
        className={`cursor-dot ${cursor.hovering ? "is-hovering" : ""}`}
        style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}
      />

      {/* Grain overlay */}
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

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Top meta strip */}
      <header
        className="top-strip relative z-10 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8"
        style={{
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.3em",
          color: "var(--color-text-tertiary)",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ background: "var(--color-accent)" }}
          />
          <span>Available · Q3 2026</span>
        </div>
        <div className="hidden sm:block">
          <span>Louisville · {time || "--:--"} ET</span>
        </div>
        <div>
          <span style={{ color: "var(--color-text-tertiary)" }}>v0.1 — sandbox</span>
        </div>
      </header>

      {/* HERO */}
      <section className="relative z-10 flex min-h-[88vh] flex-col justify-end pb-12 pt-24 sm:pb-20 sm:pt-32" style={{ paddingLeft: "48px", paddingRight: "48px" }}>
        <div
          className="w-full"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${scrollY * -0.15}px)`,
            transformStyle: "preserve-3d",
            transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          <h1
            ref={(el) => {
              (heroRef as any).current = el;
              if (el && !el.dataset.fitBound) {
                el.dataset.fitBound = "1";
                const setFit = () => {
                  // Fit the heading text within both the viewport width AND height
                  // by reading scrollWidth/scrollHeight vs the available box,
                  // then scaling font-size in CSS pixels until both axes fit.
                  const container = el.parentElement; // the w-full wrapper
                  if (!container) return;
                  // Available box: viewport minus the section's horizontal padding
                  // (48px each side from inline style on <section>), and a
                  // generous vertical budget for the hero (min-h-[88vh]).
                  const cs = getComputedStyle(el);
                  const probe = document.createElement("span");
                  probe.style.position = "absolute";
                  probe.style.visibility = "hidden";
                  probe.style.whiteSpace = "nowrap";
                  probe.style.left = "-9999px";
                  probe.style.top = "0";
                  probe.style.fontFamily = cs.fontFamily;
                  probe.style.fontWeight = cs.fontWeight || "400";
                  probe.style.fontStyle = cs.fontStyle || "normal";
                  probe.style.letterSpacing = cs.letterSpacing || "0em";
                  probe.style.textTransform = cs.textTransform || "none";
                  probe.style.lineHeight = "0.85";
                  probe.textContent = (el.textContent || "").toUpperCase();
                  document.body.appendChild(probe);
                  // Reference size: 1000px — measure natural width/height at it.
                  probe.style.fontSize = "1000px";
                  const natW = probe.getBoundingClientRect().width;
                  const natH = probe.getBoundingClientRect().height;
                  document.body.removeChild(probe);
                  if (natW <= 0 || natH <= 0) return;

                  // Width budget: viewport width minus 48px gutters (already on <section>)
                  // minus a small safety buffer so descenders/italics don't clip.
                  const targetW = Math.max(160, window.innerWidth - 96);
                  // Height budget: 80% of the hero's 88vh — leaves room for the
                  // sub line, top strip, and section padding.
                  const targetH = Math.max(80, window.innerHeight * 0.88 * 0.8);

                  // Compute size to fit width, then clamp by height.
                  let size = (targetW / natW) * 1000 * 0.985;
                  const sizeByHeight = (targetH / natH) * 1000;
                  if (sizeByHeight < size) size = sizeByHeight;

                  // Hard safety clamps so we never get a runaway or microscopic value.
                  size = Math.max(40, Math.min(320, size));
                  el.style.fontSize = `${size.toFixed(2)}px`;
                };
                setFit();
                const ro = new ResizeObserver(setFit);
                ro.observe(el.parentElement!);
                window.addEventListener("resize", setFit);
                window.addEventListener("orientationchange", setFit);
                (el as any)._fitCleanup = () => {
                  ro.disconnect();
                  window.removeEventListener("resize", setFit);
                  window.removeEventListener("orientationchange", setFit);
                };
              }
            }}
            className="hero-title"
            style={{
              lineHeight: 0.85,
              letterSpacing: "-0.05em",
              color: "var(--color-text-primary)",
              fontFamily: "'Special Gothic Condensed One', 'Arial Narrow', 'Impact', sans-serif",
              fontStyle: "normal",
              fontWeight: 400,
              textTransform: "uppercase",
              textShadow: "0 2px 0 rgba(255,255,255,0.04)",
              whiteSpace: "nowrap",
              display: "block",
              width: "100%",
              maxWidth: "100vw",
              margin: 0,
              fontSize: "120px",
            }}
          >
            <span className="hero-line hero-line-1">
              <span className="hero-line-inner">create or die</span>
            </span>
          </h1>

          <div className="hero-sub mt-8 flex flex-col gap-1 sm:mt-10">
            <p
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.4em",
                color: "var(--color-text-tertiary)",
                fontFamily: "'Bebas Neue', 'Arial Narrow', 'Impact', 'Helvetica Neue', sans-serif",
              }}
            >
              Porter Laforce
            </p>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div
        data-reveal
        className="relative z-10 mx-6 sm:mx-10"
        style={{ borderTop: "1px solid var(--color-bg)" }}
      />

      {/* PROJECTS */}
      <section className="relative z-10 px-6 py-20 sm:px-10 sm:py-32">
        <div
          data-reveal
          className="mb-12 flex items-baseline justify-between sm:mb-16"
        >
          <h2
            className="sm:text-xs"
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.4em",
              color: "var(--color-text-tertiary)",
            }}
          >
            Selected Work
          </h2>
          <span
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.3em",
              color: "var(--color-surface-2)",
            }}
          >
            06 / live
          </span>
        </div>

        <ul
          className="border-y"
          style={{
            borderColor: "var(--color-bg)",
            "--tw-divide-opacity": 1,
          } as React.CSSProperties}
        >
          {PROJECTS.map((p, i) => {
            const isLive = p.href !== "#";
            return (
              <li
                key={p.num}
                data-reveal
                data-reveal-delay={Math.min(i + 1, 6)}
                style={
                  p.accent
                    ? ({ "--color-accent-project": p.accent } as React.CSSProperties)
                    : undefined
                }
                className="border-b"
                css-border-color="var(--color-bg)"
              >
                <a
                  href={p.href}
                  aria-disabled={!isLive}
                  onClick={(e) => { if (!isLive) e.preventDefault(); }}
                  className={`proj-row flex items-baseline justify-between gap-6 py-6 sm:py-8`}
                  style={{
                    color: isLive ? "var(--color-text-secondary)" : "var(--color-surface-2)",
                    cursor: isLive ? "pointer" : "not-allowed",
                  }}
                  onMouseEnter={(e) => {
                    if (isLive)
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--color-text-primary)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = isLive
                      ? "var(--color-text-secondary)"
                      : "var(--color-surface-2)";
                  }}
                >
                  <div className="flex min-w-0 items-baseline gap-4 sm:gap-8">
                    <span
                      className="w-8 shrink-0 sm:w-12 sm:text-xs"
                      style={{
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.3em",
                        color: "var(--color-surface-3)",
                      }}
                    >
                      {p.num}
                    </span>
                    <span
                      className="truncate font-black leading-none tracking-[-0.02em]"
                      style={{
                        fontSize: "clamp(1.75rem, 6vw, 4.5rem)",
                        fontFamily:
                          "'Bebas Neue', 'Arial Narrow', 'Impact', 'Helvetica Neue', sans-serif",
                      }}
                    >
                      {p.title}
                    </span>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <p
                      className="sm:text-xs"
                      style={{
                        fontSize: "10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.3em",
                        color: "var(--color-text-tertiary)",
                      }}
                    >
                      {p.sub}
                    </p>
                  </div>
                  <span
                    className="proj-arrow shrink-0 text-2xl sm:text-3xl"
                    style={{
                      color: isLive ? "var(--color-surface-3)" : "var(--color-surface-1)",
                    }}
                    aria-hidden="true"
                  >
                    {isLive ? "↗" : "·"}
                  </span>
                </a>
                <p
                  className="-mt-3 pb-2 pl-12 sm:hidden sm:pl-20"
                  style={{
                    fontSize: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.25em",
                    color: "var(--color-surface-3)",
                  }}
                >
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
          <h2
            className="mb-6 sm:text-xs"
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.4em",
              color: "var(--color-text-tertiary)",
            }}
          >
            About
          </h2>
          <p
            className="max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--color-text-tertiary)" }}
          >
            Interfaces, systems, and editorial for the loud and the
            deliberate. I build design systems, editorial sites, and
            operational tools. Currently in Louisville, working through
            Lethal Dose Studios — a concept for a louder, more deliberate
            practice. If you want to collaborate or just want to say hi, the
            inquiry form is live.
          </p>
        </div>

        <div data-reveal data-reveal-delay="2">
          <h2
            className="mb-6 sm:text-xs"
            style={{
              fontSize: "10px",
              textTransform: "uppercase",
              letterSpacing: "0.4em",
              color: "var(--color-text-tertiary)",
            }}
          >
            Elsewhere
          </h2>
          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-2"
                  style={{
                    borderBottom: "1px solid var(--color-bg)",
                    color: "var(--color-text-tertiary)",
                    transition: "border-color 200ms, color 200ms",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderBottomColor = "var(--color-surface-3)";
                    el.style.color = "var(--color-text-primary)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderBottomColor = "var(--color-bg)";
                    el.style.color = "var(--color-text-tertiary)";
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.3em",
                      color: "var(--color-text-tertiary)",
                    }}
                  >
                    {s.label}
                  </span>
                  <span className="truncate text-sm sm:text-base">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        data-reveal
        className="relative z-10 flex flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10"
        style={{
          borderTop: "1px solid var(--color-bg)",
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.3em",
          color: "var(--color-surface-3)",
        }}
      >
        <span>© 2026 Porter Laforce</span>
        <span>Built on Zo · No tracking · No cookies</span>
      </footer>
    </div>
  );
}

