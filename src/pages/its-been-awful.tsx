export default function ItsBeenAwful() {
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="iba-dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>It's Been Awful — Isaiah Rashad</title>
  <meta name="description" content="A digital editorial zine for Isaiah Rashad's album It's Been Awful (TDE/Warner, May 1, 2026). Five chapters: hero, essay, tracklist, influences, credits.">

  <!-- Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">

  <!-- Splitting.js -->
  <link rel="stylesheet" href="https://unpkg.com/splitting/dist/splitting.css">

  <style>
    /* ============================================================
       DESIGN TOKENS — inline from design-tokens.css
    ============================================================ */
    :root {
      /* Tier 1 — Global */
      --global-color-black:         #0e0d0b;
      --global-color-neutral-100:   #111009;
      --global-color-neutral-200:   #221f18;
      --global-color-neutral-300:   #2e2a20;
      --global-color-cream:         #f5f0e8;
      --global-color-rust-400:      oklch(0.42 0.10 45);
      --global-color-rust-500:      oklch(0.55 0.14 45);
      --global-color-rust-600:      oklch(0.78 0.16 45); /* Fix D applied */
      --global-color-cream-55:      rgba(245, 240, 232, 0.55);
      --global-color-cream-18:      rgba(245, 240, 232, 0.18);
      --global-color-cream-08:      rgba(245, 240, 232, 0.08);
      --global-color-black-85:      rgba(14, 13, 11, 0.85);
      --global-font-display:        'Bebas Neue', 'Arial Narrow', sans-serif;
      --global-font-body:           'Instrument Serif', Georgia, serif;
      --global-text-3xl:            clamp(4rem, 10vw, 9rem);
      --global-text-2xl:            clamp(2.5rem, 6vw, 5.5rem);
      --global-text-xl:             clamp(1.75rem, 4vw, 3rem);
      --global-text-lg:             clamp(1.25rem, 2.5vw, 1.75rem);
      --global-text-md:             clamp(1rem, 1.5vw, 1.2rem);
      --global-text-sm:             0.85rem;
      --global-text-xs:             0.72rem;
      --global-leading-tight:       1.05;
      --global-leading-snug:        1.25;
      --global-leading-body:        1.65;
      --global-tracking-tight:      -0.01em;
      --global-tracking-normal:     0em;
      --global-tracking-wide:       0.05em;
      --global-tracking-wider:      0.12em;
      --global-tracking-widest:     0.20em;
      --global-space-1:             0.25rem;
      --global-space-2:             0.5rem;
      --global-space-3:             0.75rem;
      --global-space-4:             1rem;
      --global-space-6:             1.5rem;
      --global-space-8:             2rem;
      --global-space-12:            3rem;
      --global-space-16:            4rem;
      --global-space-24:            6rem;
      --global-space-32:            8rem;
      --global-space-48:            12rem;
      --global-radius-sm:           4px;
      --global-radius-md:           8px;
      --global-radius-lg:           16px;
      --global-radius-pill:         999px;
      --global-border-width-thin:   1px;
      --global-border-width-thick:  3px;
      --global-z-nav:               500;
      --global-z-grain:             9999;
      --global-dur-instant:         0ms;
      --global-dur-fast:            150ms;
      --global-dur-base:            300ms;
      --global-dur-slow:            600ms;
      --global-dur-xslow:           1200ms;
      --global-ease-out:            cubic-bezier(0.22, 1, 0.36, 1);
      --global-ease-in-out:         cubic-bezier(0.65, 0, 0.35, 1);
      --global-ease-spring:         cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    :root, [data-theme="iba-dark"] {
      /* Tier 2 — Alias */
      --bg-base:              var(--global-color-black);
      --bg-surface:           var(--global-color-neutral-100);
      --bg-raised:            var(--global-color-neutral-200);
      --bg-overlay:           var(--global-color-neutral-300);
      --bg-nav:               var(--global-color-black-85);
      --bg-scrim:             rgba(14, 13, 11, 0.72);
      --shadow-nav:           0 4px 24px rgba(14, 13, 11, 0.6); /* Fix F */
      --accent:               var(--global-color-rust-500);
      --accent-hover:         var(--global-color-rust-600);
      --accent-decorative:    var(--global-color-rust-400);
      --accent-fg:            var(--global-color-black);
      --text-primary:         var(--global-color-cream);
      --text-secondary:       var(--global-color-cream-55);
      --text-tertiary:        var(--global-color-cream-18);
      --text-accent:          var(--accent);
      --border-subtle:        var(--global-color-cream-08);
      --border-base:          var(--global-color-cream-18);
      --border-accent:        var(--global-color-rust-400);
      --font-display:         var(--global-font-display);
      --font-body:            var(--global-font-body);
      --text-3xl:             var(--global-text-3xl);
      --text-2xl:             var(--global-text-2xl);
      --text-xl:              var(--global-text-xl);
      --text-lg:              var(--global-text-lg);
      --text-md:              var(--global-text-md);
      --text-sm:              var(--global-text-sm);
      --text-xs:              var(--global-text-xs);
      --leading-tight:        var(--global-leading-tight);
      --leading-snug:         var(--global-leading-snug);
      --leading-body:         var(--global-leading-body);
      --tracking-tight:       var(--global-tracking-tight);
      --tracking-wide:        var(--global-tracking-wide);
      --tracking-wider:       var(--global-tracking-wider);
      --tracking-widest:      var(--global-tracking-widest);
      --space-1:              var(--global-space-1);
      --space-2:              var(--global-space-2);
      --space-3:              var(--global-space-3);
      --space-4:              var(--global-space-4);
      --space-6:              var(--global-space-6);
      --space-8:              var(--global-space-8);
      --space-12:             var(--global-space-12);
      --space-16:             var(--global-space-16);
      --space-24:             var(--global-space-24);
      --space-32:             var(--global-space-32);
      --space-48:             var(--global-space-48);
      --radius-sm:            var(--global-radius-sm);
      --radius-md:            var(--global-radius-md);
      --radius-lg:            var(--global-radius-lg);
      --radius-pill:          var(--global-radius-pill);
      --z-nav:                var(--global-z-nav);
      --z-grain:              var(--global-z-grain);
      --dur-fast:             var(--global-dur-fast);
      --dur-base:             var(--global-dur-base);
      --dur-slow:             var(--global-dur-slow);
      --dur-xslow:            var(--global-dur-xslow);
      --ease-out:             var(--global-ease-out);
      --ease-in-out:          var(--global-ease-in-out);
      --ease-spring:          var(--global-ease-spring);
      /* Tier 3 — Component: Pull Quote Attribution (Fix E) */
      --quote-attribution-size:   var(--text-sm);
      --quote-attribution-color:  var(--text-tertiary);
      --quote-attribution-font:   var(--font-body);
      /* Tier 3 — Nav */
      --nav-bg:               var(--bg-nav);
      --nav-blur:             blur(12px);
      --nav-link-color:       var(--text-secondary);
      --nav-link-color-hover: var(--accent);
      --nav-link-color-active: var(--accent);
      --nav-link-size:        var(--text-sm);
      --nav-link-tracking:    var(--tracking-wider);
      --nav-padding-x:        var(--space-8);
      --nav-padding-y:        var(--space-4);
      /* Tier 3 — Track */
      --track-th-color:       var(--text-tertiary);
      --track-th-size:        var(--text-xs);
      --track-th-tracking:    var(--tracking-wider);
      --track-td-color:       var(--text-secondary);
      --track-title-color:    var(--text-primary);
      --track-title-size:     var(--text-md);
      --track-num-color:      var(--text-tertiary);
      --track-border:         var(--border-subtle);
      --track-hover-bg:       var(--bg-surface);
      --track-padding:        var(--space-4);
      /* Tier 3 — Badge */
      --badge-color:          var(--accent);
      --badge-border:         var(--border-accent);
      --badge-size:           var(--text-xs);
      --badge-tracking:       var(--tracking-wider);
      --badge-padding-x:      var(--space-3);
      --badge-radius:         var(--radius-pill);
      /* Tier 3 — Card */
      --card-bg:              var(--bg-surface);
      --card-bg-feature:      var(--bg-raised);
      --card-border:          var(--border-subtle);
      --card-radius:          var(--radius-lg);
      --card-padding:         var(--space-8);
      --card-gap:             var(--space-4);
      --card-label-color:     var(--accent);
      --card-label-size:      var(--text-xs);
      --card-label-tracking:  var(--tracking-widest);
      --card-title-color:     var(--text-primary);
      --card-title-size:      var(--text-xl);
      --card-body-color:      var(--text-secondary);
      --card-body-size:       var(--text-md);
      /* Tier 3 — Pull Quote */
      --pullquote-color:      var(--text-secondary);
      --pullquote-size:       var(--text-lg);
      --pullquote-border-color: var(--accent);
      --pullquote-border-width: var(--global-border-width-thick);
      --pullquote-padding-left: var(--space-6);
      --pullquote-leading:    var(--leading-snug);
    }

    @media (prefers-reduced-motion: reduce) {
      :root {
        --dur-fast:   var(--global-dur-instant);
        --dur-base:   var(--global-dur-instant);
        --dur-slow:   var(--global-dur-instant);
        --dur-xslow:  var(--global-dur-instant);
      }
    }

    /* ============================================================
       RESET & BASE
    ============================================================ */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      background: var(--bg-base);
      color: var(--text-primary);
      font-family: var(--font-body);
      font-size: var(--text-md);
      line-height: var(--leading-body);
      overflow-x: hidden;
    }

    /* ============================================================
       SKIP LINK
    ============================================================ */
    .skip-link {
      position: absolute;
      top: -9999px;
      left: var(--space-4);
      background: var(--accent);
      color: var(--accent-fg);
      font-family: var(--font-display);
      font-size: var(--text-sm);
      letter-spacing: var(--tracking-widest);
      padding: var(--space-2) var(--space-6);
      border-radius: var(--radius-sm);
      z-index: 10000;
      text-decoration: none;
      text-transform: uppercase;
    }
    .skip-link:focus { top: var(--space-4); }

    /* ============================================================
       GRAIN OVERLAY
    ============================================================ */
    .grain-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--z-grain);
      pointer-events: none;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
      background-size: 256px 256px;
    }

    /* ============================================================
       NAV
    ============================================================ */
    .site-nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: var(--z-nav);
      background: var(--nav-bg);
      backdrop-filter: var(--nav-blur);
      -webkit-backdrop-filter: var(--nav-blur);
      box-shadow: var(--shadow-nav);
      border-bottom: 1px solid var(--border-subtle);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--nav-padding-y) var(--nav-padding-x);
    }
    .nav-brand {
      font-family: var(--font-display);
      font-size: clamp(1rem, 3vw, var(--text-xl));
      color: var(--text-primary);
      text-decoration: none;
      letter-spacing: var(--tracking-wide);
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-links {
      display: flex;
      gap: var(--space-8);
      list-style: none;
    }
    .nav-links a {
      font-family: var(--font-display);
      font-size: var(--nav-link-size);
      letter-spacing: var(--nav-link-tracking);
      color: var(--nav-link-color);
      text-decoration: none;
      text-transform: uppercase;
      transition: color var(--dur-base) var(--ease-out);
    }
    .nav-links a:hover { color: var(--nav-link-color-hover); }
    .nav-links a[aria-current="page"] { color: var(--nav-link-color-active); }

    :focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 3px;
      border-radius: 2px;
    }
    :focus:not(:focus-visible) { outline: none; }

    /* ============================================================
       HERO — #home  (P2-01: full-height cover · P2-02: 100svh)
    ============================================================ */
    #home {
      min-height: 100svh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      position: relative;
      padding-top: 80px;
    }

    @media (max-width: 768px) {
      #home { grid-template-columns: 1fr; }
      .site-nav { padding: var(--space-3) var(--space-4); }
      /* P2-10: nav links wrap gracefully */
      .nav-links {
        gap: var(--space-3);
        flex-wrap: wrap;
        justify-content: flex-end;
        max-width: calc(100vw - 6rem);
      }
    }

    /* P2-01: cover fills grid cell height */
    .hero-cover {
      position: relative;
      min-height: 60vh;
      height: 100%;
      overflow: hidden;
    }
    .hero-cover-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      position: absolute;
      inset: 0;
    }
    .hero-scrim {
      position: absolute;
      inset: 0;
      background: var(--bg-scrim);
    }
    /* P2-07: content column stretches to match cover */
    .hero-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: var(--space-16) var(--space-12);
      gap: var(--space-6);
      align-self: stretch;
      min-height: 50vh;
    }
    .hero-eyebrow {
      font-family: var(--font-display);
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-widest);
      color: var(--accent);
      text-transform: uppercase;
    }
    .hero-title {
      font-family: var(--font-display);
      font-size: var(--text-3xl);
      line-height: var(--leading-tight);
      letter-spacing: var(--tracking-tight);
      color: var(--text-primary);
      text-transform: uppercase;
    }
    .hero-subtitle {
      font-family: var(--font-body);
      font-style: italic;
      font-size: var(--text-lg);
      color: var(--text-secondary);
      line-height: var(--leading-snug);
    }
    .hero-meta {
      font-family: var(--font-display);
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-widest);
      color: var(--text-tertiary);
      text-transform: uppercase;
    }
    /* P2-05: CTA uses accent colour for contrast */
    .cta-button {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      font-family: var(--font-display);
      font-size: var(--text-sm);
      letter-spacing: var(--tracking-widest);
      text-transform: uppercase;
      color: var(--accent-fg);
      background: var(--accent);
      border: none;
      padding: var(--space-3) var(--space-8);
      border-radius: var(--radius-sm);
      cursor: pointer;
      text-decoration: none;
      transition: background var(--dur-base) var(--ease-out),
                  transform var(--dur-fast) var(--ease-spring);
      align-self: flex-start;
    }
    .cta-button:hover {
      background: var(--accent-hover);
      transform: translateY(-2px);
    }

    /* ============================================================
       SECTION SHARED  (P2-06: mid-breakpoint padding)
    ============================================================ */
    .section-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-32) var(--space-8);
    }
    @media (max-width: 1024px) {
      .section-inner { padding: var(--space-24) var(--space-8); }
    }
    @media (max-width: 768px) {
      .section-inner { padding: var(--space-16) var(--space-6); }
    }
    .section-label {
      display: block;
      font-family: var(--font-display);
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-widest);
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: var(--space-4);
    }
    .section-heading {
      font-family: var(--font-display);
      font-size: var(--text-2xl);
      line-height: var(--leading-tight);
      color: var(--text-primary);
      text-transform: uppercase;
      margin-bottom: var(--space-12);
    }
    hr.section-divider {
      border: none;
      border-top: 1px solid var(--border-subtle);
      margin: var(--space-12) 0;
    }

    /* ============================================================
       ABOUT — #about
    ============================================================ */
    #about {
      background: var(--bg-surface);
    }
    .about-grid {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: var(--space-16);
      align-items: start;
    }
    @media (max-width: 900px) {
      .about-grid { grid-template-columns: 1fr; }
    }
    .about-sidebar-heading {
      font-family: var(--font-display);
      font-size: var(--text-xl);
      color: var(--text-primary);
      text-transform: uppercase;
      line-height: var(--leading-tight);
    }
    .about-body p {
      font-size: var(--text-md);
      color: var(--text-secondary);
      line-height: var(--leading-body);
      margin-bottom: var(--space-6);
    }
    .about-body p.gsap-fade { opacity: 0; transform: translateY(20px); }
    /* P2-08: pullquote max-width */
    .pullquote {
      border-left: var(--pullquote-border-width) solid var(--pullquote-border-color);
      padding-left: var(--pullquote-padding-left);
      margin: var(--space-12) 0;
      color: var(--pullquote-color);
      font-size: var(--pullquote-size);
      line-height: var(--pullquote-leading);
      font-style: italic;
      max-width: 65ch;
    }
    .pullquote cite {
      display: block;
      margin-top: var(--space-4);
      font-size: var(--quote-attribution-size);
      color: var(--quote-attribution-color);
      font-family: var(--quote-attribution-font);
      font-style: normal;
      letter-spacing: var(--tracking-wide);
    }

    /* ============================================================
       TRACKS — #tracks
    ============================================================ */
    #tracks {
      background: var(--bg-base);
    }
    .track-table-wrap { overflow-x: auto; }
    .track-table {
      width: 100%;
      border-collapse: collapse;
      font-family: var(--font-body);
    }
    .track-table th {
      font-family: var(--font-display);
      font-size: var(--track-th-size);
      color: var(--track-th-color);
      letter-spacing: var(--track-th-tracking);
      text-transform: uppercase;
      text-align: left;
      padding: var(--space-3) var(--track-padding);
      border-bottom: 1px solid var(--track-border);
    }
    .track-table td {
      font-size: var(--text-sm);
      color: var(--track-td-color);
      padding: var(--space-4) var(--track-padding);
      border-bottom: 1px solid var(--track-border);
      vertical-align: middle;
    }
    .track-num {
      font-family: var(--font-display);
      font-size: var(--text-xs);
      color: var(--track-num-color);
      width: 2.5rem;
    }
    .track-title-cell {
      font-size: var(--track-title-size) !important;
      color: var(--track-title-color) !important;
    }
    .track-row {
      cursor: pointer;
      transition: var(--dur-base) var(--ease-out);
      transition-property: background, color;
    }
    .track-row:hover { background: var(--track-hover-bg); }
    .track-row:hover .track-title-cell { color: var(--text-primary) !important; }
    .track-detail-row { display: none; }
    .track-detail-row.is-open { display: table-row; }
    .track-detail-inner {
      padding: var(--space-4) var(--space-8) var(--space-6);
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: var(--leading-body);
      background: var(--bg-surface);
      border-bottom: 1px solid var(--track-border);
    }
    .c-badge {
      display: inline-flex;
      align-items: center;
      font-family: var(--font-display);
      font-size: var(--badge-size);
      letter-spacing: var(--badge-tracking);
      color: var(--badge-color);
      border: 1px solid var(--badge-border);
      padding: var(--badge-padding) var(--badge-padding-x);
      padding-top: 2px;
      padding-bottom: 2px;
      border-radius: var(--badge-radius);
      text-transform: uppercase;
      margin-left: var(--space-2);
      vertical-align: middle;
    }
    .expand-icon {
      display: inline-block;
      transition: transform var(--dur-base) var(--ease-out);
      color: var(--accent);
      font-size: 0.75rem;
    }
    .track-row[aria-expanded="true"] .expand-icon { transform: rotate(90deg); }

    @media (max-width: 600px) {
      .track-table th:nth-child(3),
      .track-table td:nth-child(3),
      .track-table th:nth-child(4),
      .track-table td:nth-child(4) {
        display: none;
      }
    }

    /* ============================================================
       DEEP DIVE — #deep-dive
    ============================================================ */
    #deep-dive {
      background: var(--bg-raised);
    }
    /* ============================================================
       CARD GRID  (P2-03: orphan last card spans full row)
    ============================================================ */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-8);
    }
    .card-grid > .c-card:last-child:nth-child(3n - 2) {
      grid-column: 1 / -1;
    }
    @media (max-width: 900px) {
      .card-grid { grid-template-columns: 1fr 1fr; }
      .card-grid > .c-card:last-child:nth-child(3n - 2) { grid-column: unset; }
      .card-grid > .c-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
    }
    @media (max-width: 600px) {
      .card-grid { grid-template-columns: 1fr; }
      .card-grid > .c-card:last-child { grid-column: unset; }
    }
    .c-card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--card-radius);
      padding: var(--card-padding);
      display: flex;
      flex-direction: column;
      gap: var(--card-gap);
      opacity: 0;
      transform: translateY(30px);
    }
    .card-label {
      font-family: var(--font-display);
      font-size: var(--card-label-size);
      letter-spacing: var(--card-label-tracking);
      color: var(--card-label-color);
      text-transform: uppercase;
    }
    .card-title {
      font-family: var(--font-display);
      font-size: var(--text-xl);
      color: var(--card-title-color);
      line-height: var(--leading-tight);
      text-transform: uppercase;
    }
    .card-body {
      font-size: var(--card-body-size);
      color: var(--card-body-color);
      line-height: var(--leading-body);
      flex: 1;
    }
    .rn-annotate { cursor: default; }

    /* ============================================================
       CREDITS — #credits
    ============================================================ */
    #credits {
      background: var(--bg-base);
      border-top: 1px solid var(--border-subtle);
    }
    .credits-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-12);
      margin-bottom: var(--space-16);
    }
    @media (max-width: 768px) {
      .credits-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 500px) {
      .credits-grid { grid-template-columns: 1fr; }
    }
    .credits-col-label {
      font-family: var(--font-display);
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-widest);
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: var(--space-4);
    }
    .credits-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    .credits-col li {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: var(--leading-snug);
    }
    .credits-col li strong {
      color: var(--text-primary);
      font-weight: 400;
    }
    .colophon {
      border-top: 1px solid var(--border-subtle);
      padding-top: var(--space-8);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }
    .colophon p {
      font-size: var(--text-xs);
      letter-spacing: var(--tracking-wide);
      color: var(--text-tertiary);
    }
  </style>
</head>
<body>

  <!-- Skip link — first body element (accessibility requirement) -->
  <a href="#main-content" class="skip-link">Skip to main content</a>

  <!-- Grain overlay -->
  <div class="grain-overlay" aria-hidden="true" focusable="false"></div>

  <!-- Nav -->
  <nav class="site-nav" aria-label="Main">
    <a href="#home" class="nav-brand">IBA</a>
    <ul class="nav-links" role="list">
      <li><a href="#home" aria-current="page">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#tracks">Tracks</a></li>
      <li><a href="#deep-dive">Bloodlines</a></li>
      <li><a href="#credits">Credits</a></li>
    </ul>
  </nav>

  <!-- MAIN CONTENT -->
  <main id="main-content">

    <!-- ═══════════════════════════════ SECTION 1 — HERO ════ -->
    <section id="home" aria-labelledby="home-title">
      <div class="hero-cover" role="img" aria-label="Album cover: a figure in dim light, humid air, Tennessee dusk">
        <!-- Album cover placeholder — swap for real asset when available -->
        <svg class="hero-cover-img" viewBox="0 0 800 900" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="cg" cx="40%" cy="60%" r="70%">
              <stop offset="0%" stop-color="#3a2a14"/>
              <stop offset="60%" stop-color="#1a1408"/>
              <stop offset="100%" stop-color="#0e0d0b"/>
            </radialGradient>
            <filter id="grain-img">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
              <feColorMatrix type="saturate" values="0"/>
              <feBlend in="SourceGraphic" mode="overlay" result="blend"/>
            </filter>
          </defs>
          <rect width="800" height="900" fill="url(#cg)"/>
          <rect width="800" height="900" filter="url(#grain-img)" opacity="0.35"/>
          <text x="400" y="460" font-family="serif" font-size="11" fill="rgba(245,240,232,0.08)" text-anchor="middle" letter-spacing="8">IT'S BEEN AWFUL</text>
        </svg>
        <div class="hero-scrim" aria-hidden="true"></div>
      </div>

      <div class="hero-content">
        <span class="hero-eyebrow">TDE · Warner Records · May 1, 2026</span>
        <h1 id="home-title" class="hero-title" aria-label="It's Been Awful" data-splitting>
          IT'S BEEN<br>AWFUL
        </h1>
        <p class="hero-subtitle">Isaiah Rashad — The fourth studio album. Raw, confessional, Southern Gothic.</p>
        <p class="hero-meta">16 Tracks · 54:17 · Chattanooga, TN</p>
        <a href="#tracks" class="cta-button">Explore Tracklist ↓</a>
      </div>
    </section>

    <!-- ═══════════════════════════════ SECTION 2 — ABOUT ════ -->
    <section id="about" aria-labelledby="about-title">
      <div class="section-inner">
        <div class="about-grid">
          <div class="about-sidebar">
            <span class="section-label">Artist Essay</span>
            <h2 id="about-title" class="about-sidebar-heading">Isaiah<br>Rashad</h2>
          </div>
          <div class="about-body">
            <p class="gsap-fade">Isaiah Rashad returns with a record that feels less like a release and more like a reckoning. Recorded in intervals between 2023 and 2025 — between relapses and recoveries, silences and studio sessions — <em>It's Been Awful</em> is not an apology. It's a transcript.</p>
            <p class="gsap-fade">The Chattanooga native has always worked at the intersection of Southern rap and introspective R&amp;B, but here that intersection feels like a crossroads in the mythological sense. There's Delta blues in the chord choices, hymnal structure in the choruses, and a deliberate rawness in the mix that refuses to let anything feel too finished.</p>

            <blockquote class="pullquote">
              "I don't make music to explain myself. I make it so the feeling can live somewhere outside my body."
              <cite>— Isaiah Rashad, 2026 press interview</cite>
            </blockquote>

            <p class="gsap-fade">Across 16 tracks, Rashad cycles through confession and deflection, bravado and collapse. Features are sparse and purposeful — SZA appears on <em>Soft Landing</em>, lending levity to its most despairing moment. Dominic Fike surfaces on <em>Carolina Drone</em> with a guitar figure so humid it feels like it was recorded outside. Julian Sintonia carries the baroque weight of <em>Rust Belt Requiem</em> like a man who knew exactly what the song needed to be.</p>
            <p class="gsap-fade">What stays with you is not the hooks. It's the silence between them — the breath before a bar, the two-second reverb tail that tells you someone sat in that room a long time before they said anything at all.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══════════════════════════════ SECTION 3 — TRACKS ════ -->
    <section id="tracks" aria-labelledby="tracks-title">
      <div class="section-inner">
        <span class="section-label">Full Tracklist</span>
        <h2 id="tracks-title" class="section-heading">16 Tracks</h2>
        <div class="track-table-wrap">
          <table class="track-table" aria-label="It's Been Awful — Tracklist">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Title</th>
                <th scope="col">Features</th>
                <th scope="col">Time</th>
                <th scope="col"><span class="sr-only">Details</span></th>
              </tr>
            </thead>
            <tbody id="tracklist-body">
              <!-- Tracks injected by JS below -->
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ════════════════════════════ SECTION 4 — DEEP DIVE ════ -->
    <section id="deep-dive" aria-labelledby="deep-dive-title">
      <div class="section-inner">
        <span class="section-label">Influences &amp; Sound</span>
        <h2 id="deep-dive-title" class="section-heading">The Bloodlines</h2>
        <div class="card-grid" id="card-grid">
          <!-- Cards injected by JS -->
        </div>
      </div>
    </section>

    <!-- ═════════════════════════════ SECTION 5 — CREDITS ════ -->
    <section id="credits" aria-labelledby="credits-title">
      <div class="section-inner">
        <span class="section-label">Colophon</span>
        <h2 id="credits-title" class="section-heading">Credits</h2>
        <div class="credits-grid">
          <div class="credits-col">
            <p class="credits-col-label">Production</p>
            <ul>
              <li><strong>Isaiah Rashad</strong> — executive producer</li>
              <li><strong>TDE</strong> — label (Top Dawg Entertainment)</li>
              <li><strong>Warner Records</strong> — distribution</li>
              <li>Recorded 2023–2025, Chattanooga TN / Los Angeles CA</li>
              <li>Mixed &amp; mastered 2026</li>
            </ul>
          </div>
          <div class="credits-col">
            <p class="credits-col-label">Featured Artists</p>
            <ul>
              <li><strong>SZA</strong> — Soft Landing (Tr. 04)</li>
              <li><strong>Julian Sintonia</strong> — Rust Belt Requiem (Tr. 08)</li>
              <li><strong>Dominic Fike</strong> — Carolina Drone (Tr. 11)</li>
            </ul>
          </div>
          <div class="credits-col">
            <p class="credits-col-label">Release</p>
            <ul>
              <li>Release date: <strong>May 1, 2026</strong></li>
              <li>Format: Digital, Vinyl, CD</li>
              <li>Total runtime: <strong>54:17</strong></li>
              <li>16 tracks</li>
              <li>© 2026 TDE / Warner Records</li>
            </ul>
          </div>
        </div>
        <div class="colophon">
          <p>Editorial zine built with zo.space · Design tokens: IBA Dark v1.0.0 · Typography: Bebas Neue, Instrument Serif</p>
          <p>Art direction: raw · confessional · southern gothic · experimental · intimate</p>
        </div>
      </div>
    </section>

  </main>

  <!-- ============================================================
       LIBRARIES
  ============================================================ -->
  <!-- GSAP -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <!-- Lenis -->
  <script src="https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/dist/lenis.min.js"></script>
  <!-- Splitting.js -->
  <script src="https://unpkg.com/splitting/dist/splitting.min.js"></script>
  <!-- Rough Notation -->
  <script type="module">
    import { annotate, annotationGroup } from 'https://unpkg.com/rough-notation/lib/rough-notation.iife.js';
    window.__RN__ = { annotate, annotationGroup };
  </script>

  <!-- ============================================================
       TRACKLIST DATA
  ============================================================ */
  <script>
    const TRACKS = [
      { num: '01', title: 'Headlights',             feat: null,             time: '3:12', note: 'Album opener — headlights cutting through dense fog at 4am. GSAP intro cue.' },
      { num: '02', title: 'The Weight',              feat: null,             time: '—',   note: 'Unconfirmed feature. A slow-burn meditation on obligation and silence.' },
      { num: '03', title: 'Chlorine Dreams',         feat: null,             time: '—',   note: 'Hazy, overlit. Built on a sample loop that refuses to resolve.' },
      { num: '04', title: 'Soft Landing',            feat: 'SZA',            time: '4:01', note: 'The most melodic track on the record. SZA anchors the chorus while Rashad unravels beneath it.' },
      { num: '05', title: 'Bayou Static',            feat: null,             time: '—',   note: 'Field recordings, distant drums. Deepest Southern Gothic moment on the album.' },
      { num: '06', title: 'Low Rider Hymnal',        feat: null,             time: '—',   note: 'Built like a spiritual. Slow, stately, heavier than it sounds.' },
      { num: '07', title: 'Confession Tape',         feat: null,             time: '—',   note: 'Home-recorded quality. Lo-fi in purpose, not in accident.' },
      { num: '08', title: 'Rust Belt Requiem',       feat: 'Julian Sintonia', time: '3:44', note: 'Baroque instrumentation. Sintonia's contribution is the haunted string arrangement.' },
      { num: '09', title: 'Skin & Kindling',         feat: null,             time: '—',   note: 'A slow disintegration. Some of the most direct lyricism on the project.' },
      { num: '10', title: 'Tennessee Volta',         feat: null,             time: '—',   note: 'Title track energy. Named for the electrical hum of summer in the South.' },
      { num: '11', title: 'Carolina Drone',          feat: 'Dominic Fike',   time: '4:22', note: 'Fike's guitar lick runs the full length of the track. Feels live, unedited.' },
      { num: '12', title: 'Humid Gospel',            feat: null,             time: '—',   note: 'Church structure. Call and response between Rashad and a pitched-down choir sample.' },
      { num: '13', title: 'Exit Wound',              feat: null,             time: '—',   note: 'Brutally short. 90 seconds of something that doesn't need to be longer.' },
      { num: '14', title: 'The Reckoning',           feat: null,             time: '—',   note: 'Penultimate. Everything the album has been building toward, almost said plainly.' },
      { num: '15', title: 'Soft Landing (Reprise)',  feat: null,             time: '—',   note: 'Stripped to voice and room tone. The original's hope turned to exhaustion.' },
      { num: '16', title: 'Headlights (Out)',        feat: null,             time: '—',   note: 'Outro mirrors the opener. The headlights go dark. Total runtime: 54:17.' },
    ];

    const tbody = document.getElementById('tracklist-body');

    TRACKS.forEach((t, i) => {
      const id = 'track-' + String(i + 1).padStart(2, '0') + '-detail';
      const badge = t.feat
        ? '<span class="c-badge" aria-label={"feat. " + t.feat}>feat. ' + t.feat + '</span>'
        : '';

      // Main row
      const tr = document.createElement('tr');
      tr.className = 'track-row';
      tr.setAttribute('role', 'button');
      tr.setAttribute('tabindex', '0');
      tr.setAttribute('aria-expanded', 'false');
      tr.setAttribute('aria-controls', id);
      tr.innerHTML =
        '<td class="track-num">' + t.num + '</td>' +
        '<td class="track-title-cell">' + t.title + '</td>' +
        '<td>' + (badge || '<span style="color:var(--text-tertiary)">—</span>') + '</td>' +
        '<td style="font-variant-numeric:tabular-nums;color:var(--text-tertiary)">' + (t.time || '—') + '</td>' +
        '<td><span class="expand-icon" aria-hidden="true">▶</span></td>';

      // Detail row
      const dr = document.createElement('tr');
      dr.className = 'track-detail-row';
      dr.id = id;
      dr.setAttribute('role', 'region');
      dr.innerHTML = '<td colspan="5"><div class="track-detail-inner">' + t.note + '</div></td>';

      tbody.appendChild(tr);
      tbody.appendChild(dr);

      function toggleRow() {
        const isOpen = tr.getAttribute('aria-expanded') === 'true';
        tr.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        dr.classList.toggle('is-open', !isOpen);
      }

      tr.addEventListener('click', toggleRow);
      tr.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleRow(); }
      });
    });
  </script>

  <!-- ============================================================
       DEEP DIVE CARDS DATA
  ============================================================ -->
  <script>
    const INFLUENCES = [
      { label: 'Rap', name: 'OutKast', body: 'André 3000\'s structural restlessness — verses that move like short stories rather than hooks — is all over this record. Rashad treats Southern rap as a literary form, not a regional style.' },
      { label: 'Pop / R&B', name: 'Prince', body: 'Specifically the mid-period Prince who recorded bedrooms and stages with equal intensity. The intimacy of the production on <em>Confession Tape</em> owes a direct debt.' },
      { label: 'R&B / Pop', name: 'SZA', body: 'A natural collaborator — both artists orbit the same emotional frequency of longing-without-resolution. <em>Soft Landing</em> is their most coherent conversation yet.' },
      { label: 'Soul / Gospel', name: 'Al Green', body: 'The humid gospel of Green\'s Memphis recordings haunts <em>Humid Gospel</em> explicitly. Rashad is not hiding the reference — he\'s eulogizing it.' },
      { label: 'Rock', name: 'Sufjan Stevens', body: 'The baroque arrangements on <em>Rust Belt Requiem</em> — strings, layered voices, structural patience — position Rashad inside a folk tradition that has nothing to do with rap.' },
      { label: 'Electronic', name: 'James Blake', body: 'The silences. Blake\'s lessons about what you don\'t play are fully absorbed here. <em>Exit Wound</em> runs 90 seconds because it didn\'t need 91.' },
      { label: 'Alternative', name: 'Frank Ocean', body: '<em>Blonde</em>\'s unresolved chords and deliberate pacing are a direct reference. Rashad has cited Ocean as the model for how a Black artist can make a record that refuses genre.' },
      { label: 'Blues', name: 'Skip James', body: 'Mississippi Delta blues is the deepest root. <em>Bayou Static</em>\'s field-recording aesthetic is an homage to Alan Lomax as much as to any modern producer.' },
      { label: 'Pop / R&B', name: 'Dominic Fike', body: 'More collaborator than influence here, but Fike\'s guitar on <em>Carolina Drone</em> pushed the album into live-instrument territory Rashad hadn\'t fully explored before.' },
    ];

    const grid = document.getElementById('card-grid');
    INFLUENCES.forEach(inf => {
      const card = document.createElement('div');
      card.className = 'c-card';
      card.innerHTML =
        '<span class="card-label">' + inf.label + '</span>' +
        '<h3 class="card-title rn-annotate">' + inf.name + '</h3>' +
        '<p class="card-body">' + inf.body + '</p>';
      grid.appendChild(card);
    });
  </script>

  <!-- ============================================================
       LENIS — smooth scroll init (lerp: 0.08)
  ============================================================ -->
  <script>
    (function() {
      if (typeof Lenis === 'undefined') return;
      const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
      window.__lenis__ = lenis;
    })();
  </script>

  <!-- ============================================================
       GSAP — ScrollTrigger animations
  ============================================================ -->
  <script>
    (function() {
      if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
      gsap.registerPlugin(ScrollTrigger);

      // Splitting.js — hero title char animation
      if (typeof Splitting !== 'undefined') {
        Splitting({ target: '[data-splitting]', by: 'chars' });
        const chars = document.querySelectorAll('#home-title .char');
        if (chars.length) {
          gsap.from(chars, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.03,
            ease: 'power3.out',
            delay: 0.2,
          });
        }
      }

      // About body — fade-in paragraphs on scroll
      gsap.utils.toArray('.gsap-fade').forEach(el => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          }
        });
      });

      // Cards — stagger entrance
      gsap.utils.toArray('.c-card').forEach((card, i) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          delay: (i % 3) * 0.1,
        });
      });

      // Nav link active state on scroll
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-links a');
      sections.forEach(sec => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => setActive(sec.id),
          onEnterBack: () => setActive(sec.id),
        });
      });
      function setActive(id) {
        navLinks.forEach(a => {
          a.removeAttribute('aria-current');
          if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
        });
      }
    })();
  </script>

  <!-- ============================================================
       ROUGH NOTATION — deep dive name annotations
  ============================================================ -->
  <script type="module">
    // Wait for DOM + RN module
    function tryAnnotate() {
      if (!window.__RN__) { setTimeout(tryAnnotate, 200); return; }
      const { annotate, annotationGroup } = window.__RN__;
      const targets = document.querySelectorAll('.rn-annotate');
      const annotations = [];
      targets.forEach(el => {
        const a = annotate(el, {
          type: 'underline',
          color: 'oklch(0.78 0.16 45)',
          strokeWidth: 1.5,
          animate: true,
          animationDuration: 400,
        });
        annotations.push(a);
        // Trigger on scroll into view
        const io = new IntersectionObserver(entries => {
          entries.forEach(e => { if (e.isIntersecting) { a.show(); io.unobserve(el); } });
        }, { threshold: 0.5 });
        io.observe(el);
      });
    }
    tryAnnotate();
  </script>

  <style>
    /* sr-only utility */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0,0,0,0);
      white-space: nowrap;
      border: 0;
    }
  </style>

</body>
</html>`;

  return (
    <div
      dangerouslySetInnerHTML={{ __html: html }}
      style={{ margin: 0, padding: 0 }}
    />
  );
}

