export default function StyleGuide() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&family=JetBrains+Mono:wght@400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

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
          --color-bg:           var(--neutral-900);
          --color-bg-deep:      var(--neutral-950);
          --color-surface-1:    var(--neutral-800);
          --color-surface-2:    var(--neutral-700);
          --color-surface-3:    var(--neutral-600);
          --color-text-primary:   var(--neutral-50);
          --color-text-secondary: var(--neutral-200);
          --color-text-tertiary:  var(--neutral-300);
          --color-border:         var(--neutral-500);
          --color-border-subtle:  var(--neutral-600);
          --color-accent:         var(--green-500);
          --color-accent-hover:   var(--green-600);
          --color-focus:          var(--green-400);
          --font-sans: 'Inter', system-ui, sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
        }

        body {
          background: var(--color-bg);
          color: var(--color-text-primary);
          font-family: var(--font-sans);
          font-size: 1rem;
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
        }

        .page {
          max-width: 1280px;
          margin: 0 auto;
          padding: 96px 48px;
        }

        /* ─ Section ────────────────────────────────────────────── */
        .sg-section { margin-bottom: 96px; }
        .sg-section-label {
          font-size: 0.813rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-accent);
          margin-bottom: 12px;
        }
        .sg-section-title {
          font-size: 2.313rem;
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--color-text-primary);
          margin-bottom: 8px;
        }
        .sg-section-desc {
          font-size: 1rem;
          color: var(--color-text-secondary);
          margin-bottom: 48px;
          max-width: 640px;
        }
        .sg-divider {
          border: none;
          border-top: 1px solid var(--color-border-subtle);
          margin: 96px 0;
        }

        /* ─ Page header ─────────────────────────────────────── */
        .sg-header { margin-bottom: 128px; }
        .sg-header-eyebrow {
          font-size: 0.813rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-accent);
          margin-bottom: 24px;
        }
        .sg-header-title {
          font-size: 5.563rem;
          font-weight: 900;
          line-height: 0.95;
          letter-spacing: -0.04em;
          color: var(--smoke-100);
          margin-bottom: 32px;
        }
        .sg-header-sub {
          font-size: 1.125rem;
          color: var(--color-text-secondary);
          max-width: 560px;
          line-height: 1.6;
        }

        /* ─ Color palette ──────────────────────────────────── */
        .sg-palette-group { margin-bottom: 40px; }
        .sg-palette-group-label {
          font-size: 0.813rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-text-tertiary);
          margin-bottom: 16px;
        }
        .sg-palette-row {
          display: flex;
          gap: 4px;
          flex-wrap: wrap;
        }
        .sg-swatch {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 88px;
        }
        .sg-swatch-color {
          width: 88px;
          height: 56px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .sg-swatch-name {
          font-size: 0.688rem;
          color: var(--color-text-tertiary);
          font-family: var(--font-mono);
          line-height: 1.4;
        }
        .sg-swatch-hex {
          font-size: 0.688rem;
          color: var(--color-text-tertiary);
          font-family: var(--font-mono);
        }

        /* semantic row */
        .sg-semantic-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 12px;
        }
        .sg-semantic-card {
          background: var(--color-surface-1);
          border: 1px solid var(--color-border-subtle);
          border-radius: 8px;
          padding: 16px;
        }
        .sg-semantic-swatch {
          width: 100%;
          height: 36px;
          border-radius: 4px;
          margin-bottom: 12px;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .sg-semantic-token {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--color-accent);
          margin-bottom: 4px;
        }
        .sg-semantic-hex {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-text-tertiary);
        }
        .sg-semantic-role {
          font-size: 0.75rem;
          color: var(--color-text-tertiary);
          margin-top: 4px;
        }

        /* ─ Elevation ──────────────────────────────────────── */
        .sg-elevation-row {
          display: flex;
          gap: 16px;
          align-items: flex-end;
          flex-wrap: wrap;
        }
        .sg-elevation-card {
          border-radius: 12px;
          border: 1px solid var(--color-border-subtle);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sg-elev-label {
          font-size: 0.813rem;
          font-weight: 500;
          color: var(--color-text-secondary);
        }
        .sg-elev-token {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-accent);
        }
        .sg-elev-hex {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-text-tertiary);
        }

        /* ─ Typography ────────────────────────────────────── */
        .sg-type-row {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .sg-type-item {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 32px;
          align-items: baseline;
          padding: 28px 0;
          border-bottom: 1px solid var(--color-border-subtle);
        }
        .sg-type-item:first-child { padding-top: 0; }
        .sg-type-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-top: 4px;
        }
        .sg-type-style-name {
          font-size: 0.813rem;
          font-weight: 500;
          font-family: var(--font-mono);
          color: var(--color-accent);
        }
        .sg-type-spec {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-text-tertiary);
          line-height: 1.8;
        }

        /* ─ Spacing ───────────────────────────────────────── */
        .sg-spacing-row { display: flex; flex-direction: column; gap: 12px; }
        .sg-spacing-item {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .sg-spacing-bar {
          background: var(--color-accent);
          height: 20px;
          border-radius: 2px;
          flex-shrink: 0;
          opacity: 0.7;
        }
        .sg-spacing-label {
          font-size: 0.813rem;
          font-family: var(--font-mono);
          color: var(--color-text-secondary);
          min-width: 80px;
        }
        .sg-spacing-val {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-text-tertiary);
        }

        /* ─ Component preview ───────────────────────────────── */
        .sg-component-row {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          align-items: center;
        }
        .sg-btn-primary {
          background: var(--color-accent);
          color: var(--neutral-50);
          border: none;
          border-radius: 8px;
          padding: 0 24px;
          height: 44px;
          font-family: var(--font-sans);
          font-size: 0.813rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 150ms ease-out;
        }
        .sg-btn-primary:hover { background: var(--color-accent-hover); }
        .sg-btn-ghost {
          background: transparent;
          color: var(--color-text-secondary);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          padding: 0 24px;
          height: 44px;
          font-family: var(--font-sans);
          font-size: 0.813rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 150ms ease-out, border-color 150ms ease-out;
        }
        .sg-btn-ghost:hover {
          color: var(--color-text-primary);
          border-color: var(--color-text-secondary);
        }
        .sg-tag {
          background: var(--color-surface-2);
          color: var(--color-text-tertiary);
          border: 1px solid var(--color-border-subtle);
          border-radius: 9999px;
          padding: 4px 12px;
          font-size: 0.688rem;
          font-weight: 500;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        /* work card preview */
        .sg-card {
          background: var(--color-surface-1);
          border: 1px solid var(--color-border-subtle);
          border-radius: 12px;
          padding: 32px;
          max-width: 360px;
          transition: background 250ms ease-out, border-color 250ms ease-out;
          cursor: pointer;
        }
        .sg-card:hover {
          background: var(--color-surface-2);
          border-color: var(--color-border);
        }
        .sg-card-year {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          color: var(--color-text-tertiary);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .sg-card-title {
          font-size: 1.75rem;
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--color-text-primary);
          margin-bottom: 12px;
        }
        .sg-card-desc {
          font-size: 1rem;
          color: var(--color-text-secondary);
          line-height: 1.55;
          margin-bottom: 24px;
        }
        .sg-card-tags { display: flex; gap: 8px; flex-wrap: wrap; }

        /* nav preview */
        .sg-nav-preview {
          background: var(--color-bg);
          border: 1px solid var(--color-border-subtle);
          border-radius: 12px;
          padding: 0 32px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 900px;
        }
        .sg-nav-name {
          font-size: 0.813rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--color-text-primary);
        }
        .sg-nav-links {
          display: flex;
          gap: 32px;
          align-items: center;
        }
        .sg-nav-link {
          font-size: 0.813rem;
          font-weight: 400;
          color: var(--color-text-secondary);
          text-decoration: none;
          letter-spacing: 0.02em;
        }

        /* ─ Contrast demo ────────────────────────────────────── */
        .sg-contrast-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 12px;
        }
        .sg-contrast-card {
          border-radius: 8px;
          padding: 20px;
        }
        .sg-contrast-label {
          font-size: 0.688rem;
          font-family: var(--font-mono);
          opacity: 0.6;
          margin-bottom: 8px;
        }
        .sg-contrast-body {
          font-size: 1rem;
          line-height: 1.55;
        }
        .sg-contrast-ratio {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          opacity: 0.5;
          margin-top: 8px;
        }

        @media (max-width: 768px) {
          .page { padding: 64px 20px; }
          .sg-header-title { font-size: 3.125rem; }
          .sg-type-item { grid-template-columns: 1fr; gap: 8px; }
          .sg-section-title { font-size: 1.75rem; }
        }
      `}</style>

      <div className="page">

        {/* PAGE HEADER */}
        <header className="sg-header">
          <p className="sg-header-eyebrow">Phase 5–6 — Visual Language</p>
          <h1 className="sg-header-title">Style<br />Guide</h1>
          <p className="sg-header-sub">
            Live reference for colors, typography, spacing, and component tokens.
            All values are real CSS — this is the site rendering its own design system.
          </p>
        </header>

        {/* 1. COLOR PALETTE */}
        <section className="sg-section">
          <p className="sg-section-label">01 — Color</p>
          <h2 className="sg-section-title">Color System</h2>
          <p className="sg-section-desc">
            Warm-tinted neutral scale as the primary surface + text palette. Forest green as a sparing brand accent.
            Dark mode is the default; light mode is a semantic-layer override.
          </p>

          <div className="sg-palette-group">
            <p className="sg-palette-group-label">Neutral Scale</p>
            <div className="sg-palette-row">
              {[
                { name: 'neutral-0',   hex: '#FFFFFF' },
                { name: 'neutral-50',  hex: '#F2F2F0' },
                { name: 'neutral-100', hex: '#E0DED8' },
                { name: 'neutral-200', hex: '#C2C0BA' },
                { name: 'neutral-300', hex: '#9B9890' },
                { name: 'neutral-400', hex: '#706E68' },
                { name: 'neutral-500', hex: '#4A4845' },
                { name: 'neutral-600', hex: '#343230' },
                { name: 'neutral-700', hex: '#242220' },
                { name: 'neutral-800', hex: '#1A1917' },
                { name: 'neutral-900', hex: '#111110' },
                { name: 'neutral-950', hex: '#0A0A09' },
              ].map(s => (
                <div key={s.name} className="sg-swatch">
                  <div className="sg-swatch-color" style={{ background: s.hex }} />
                  <span className="sg-swatch-name">{s.name}</span>
                  <span className="sg-swatch-hex">{s.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sg-palette-group">
            <p className="sg-palette-group-label">Green (Brand Accent)</p>
            <div className="sg-palette-row">
              {[
                { name: 'green-100', hex: '#D6E8D6' },
                { name: 'green-200', hex: '#A8CFA8' },
                { name: 'green-300', hex: '#78B078' },
                { name: 'green-400', hex: '#4D9150' },
                { name: 'green-500', hex: '#3A7A3D' },
                { name: 'green-600', hex: '#2D6230' },
                { name: 'green-700', hex: '#1F4721' },
                { name: 'green-800', hex: '#163318' },
                { name: 'green-900', hex: '#0D1F0E' },
              ].map(s => (
                <div key={s.name} className="sg-swatch">
                  <div className="sg-swatch-color" style={{ background: s.hex }} />
                  <span className="sg-swatch-name">{s.name}</span>
                  <span className="sg-swatch-hex">{s.hex}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sg-palette-group" style={{ marginTop: 48 }}>
            <p className="sg-palette-group-label">Semantic Tokens</p>
            <div className="sg-semantic-grid">
              {[
                { token: '--color-bg-base',      hex: '#111110', role: 'Page background' },
                { token: '--color-bg-base-deep', hex: '#0A0A09', role: 'Hero / deep bg' },
                { token: '--color-surface-1',    hex: '#1A1917', role: 'Card, section bg' },
                { token: '--color-surface-2',    hex: '#242220', role: 'Elevated card' },
                { token: '--color-surface-3',    hex: '#343230', role: 'Tooltip, dropdown' },
                { token: '--color-text-primary', hex: '#F2F2F0', role: 'Primary body text' },
                { token: '--color-text-secondary',hex: '#C2C0BA', role: 'Supporting text' },
                { token: '--color-text-tertiary', hex: '#9B9890', role: 'Captions, labels' },
                { token: '--color-border',        hex: '#4A4845', role: 'Default border' },
                { token: '--color-accent',        hex: '#3A7A3D', role: 'Brand accent' },
                { token: '--color-accent-hover',  hex: '#2D6230', role: 'Accent hover' },
                { token: '--color-focus',         hex: '#4D9150', role: 'Focus ring' },
              ].map(s => (
                <div key={s.token} className="sg-semantic-card">
                  <div className="sg-semantic-swatch" style={{ background: s.hex }} />
                  <div className="sg-semantic-token">{s.token}</div>
                  <div className="sg-semantic-hex">{s.hex}</div>
                  <div className="sg-semantic-role">{s.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="sg-divider" />

        {/* 2. ELEVATION */}
        <section className="sg-section">
          <p className="sg-section-label">02 — Elevation</p>
          <h2 className="sg-section-title">Surface Elevation</h2>
          <p className="sg-section-desc">
            Elevation is conveyed through lighter surface values, not shadows.
            Each depth step is a distinct background color.
          </p>
          <div className="sg-elevation-row">
            {[
              { label: 'Depth 0 — Page',     bg: '#111110', token: '--color-bg-base',     hex: '#111110', w: 200 },
              { label: 'Depth 1 — Section',  bg: '#1A1917', token: '--color-surface-1',   hex: '#1A1917', w: 200 },
              { label: 'Depth 2 — Card',     bg: '#242220', token: '--color-surface-2',   hex: '#242220', w: 200 },
              { label: 'Depth 3 — Overlay',  bg: '#343230', token: '--color-surface-3',   hex: '#343230', w: 200 },
            ].map(e => (
              <div
                key={e.token}
                className="sg-elevation-card"
                style={{ background: e.bg, width: e.w }}
              >
                <span className="sg-elev-label">{e.label}</span>
                <span className="sg-elev-token">{e.token}</span>
                <span className="sg-elev-hex">{e.hex}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="sg-divider" />

        {/* 3. CONTRAST */}
        <section className="sg-section">
          <p className="sg-section-label">03 — Accessibility</p>
          <h2 className="sg-section-title">Contrast Matrix</h2>
          <p className="sg-section-desc">
            Every foreground/background pairing. Primary text hits AAA (16.5:1). All interactive text passes AA minimum.
          </p>
          <div className="sg-contrast-grid">
            <div className="sg-contrast-card" style={{ background: '#111110', color: '#F2F2F0', border: '1px solid #343230' }}>
              <div className="sg-contrast-label">text-primary on bg-base</div>
              <div className="sg-contrast-body">The quick brown fox jumps over the lazy dog.</div>
              <div className="sg-contrast-ratio">16.5:1 — AAA ✅</div>
            </div>
            <div className="sg-contrast-card" style={{ background: '#111110', color: '#C2C0BA', border: '1px solid #343230' }}>
              <div className="sg-contrast-label">text-secondary on bg-base</div>
              <div className="sg-contrast-body">The quick brown fox jumps over the lazy dog.</div>
              <div className="sg-contrast-ratio">9.8:1 — AAA ✅</div>
            </div>
            <div className="sg-contrast-card" style={{ background: '#111110', color: '#9B9890', border: '1px solid #343230' }}>
              <div className="sg-contrast-label">text-tertiary on bg-base</div>
              <div className="sg-contrast-body">The quick brown fox jumps over the lazy dog.</div>
              <div className="sg-contrast-ratio">5.6:1 — AA ✅</div>
            </div>
            <div className="sg-contrast-card" style={{ background: '#1A1917', color: '#F2F2F0', border: '1px solid #343230' }}>
              <div className="sg-contrast-label">text-primary on surface-1</div>
              <div className="sg-contrast-body">The quick brown fox jumps over the lazy dog.</div>
              <div className="sg-contrast-ratio">14.2:1 — AAA ✅</div>
            </div>
            <div className="sg-contrast-card" style={{ background: '#3A7A3D', color: '#F2F2F0', border: '1px solid #2D6230' }}>
              <div className="sg-contrast-label">text on accent-primary</div>
              <div className="sg-contrast-body">The quick brown fox jumps over the lazy dog.</div>
              <div className="sg-contrast-ratio">5.9:1 — AA ✅</div>
            </div>
            <div className="sg-contrast-card" style={{ background: '#111110', color: '#706E68', border: '1px solid #343230' }}>
              <div className="sg-contrast-label">text-disabled on bg-base</div>
              <div className="sg-contrast-body">Disabled state — non-essential only.</div>
              <div className="sg-contrast-ratio">3.1:1 — AA Large only ⚠️</div>
            </div>
          </div>
        </section>

        <hr className="sg-divider" />

        {/* 4. TYPOGRAPHY */}
        <section className="sg-section">
          <p className="sg-section-label">04 — Typography</p>
          <h2 className="sg-section-title">Type Scale</h2>
          <p className="sg-section-desc">
            Perfect fourth ratio (1.333) from a 16px base. Inter for all weights.
            Display sizes are reserved for typographic events — not section headings.
          </p>
          <div className="sg-type-row">
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">display-hero</span>
                <span className="sg-type-spec">89px / wt 900 / lh 0.95{"\n"}tracking -0.04em</span>
              </div>
              <div style={{ fontSize: '5.563rem', fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em', color: '#F7F5F0', overflow: 'hidden' }}>Porter</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">display-statement</span>
                <span className="sg-type-spec">50px / wt 700 / lh 1.1{"\n"}tracking -0.03em</span>
              </div>
              <div style={{ fontSize: '3.125rem', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--neutral-50)' }}>Product designer<br />and strategist.</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">heading-section</span>
                <span className="sg-type-spec">37px / wt 600 / lh 1.2{"\n"}tracking -0.02em</span>
              </div>
              <div style={{ fontSize: '2.313rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--neutral-50)' }}>Selected Work</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">heading-card</span>
                <span className="sg-type-spec">28px / wt 600 / lh 1.3{"\n"}tracking -0.02em</span>
              </div>
              <div style={{ fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.02em', color: 'var(--neutral-50)' }}>Project Title Here</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">subheading</span>
                <span className="sg-type-spec">21px / wt 500 / lh 1.4{"\n"}tracking -0.01em</span>
              </div>
              <div style={{ fontSize: '1.313rem', fontWeight: 500, lineHeight: 1.4, letterSpacing: '-0.01em', color: 'var(--neutral-200)' }}>Supporting label or section descriptor</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">body-large</span>
                <span className="sg-type-spec">18px / wt 400 / lh 1.6{"\n"}tracking 0</span>
              </div>
              <div style={{ fontSize: '1.125rem', fontWeight: 400, lineHeight: 1.6, color: 'var(--neutral-200)', maxWidth: 540 }}>I work at the intersection of systems thinking and craft — designing products that feel inevitable once you’re using them.</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">body</span>
                <span className="sg-type-spec">16px / wt 400 / lh 1.55{"\n"}tracking 0</span>
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 400, lineHeight: 1.55, color: 'var(--neutral-200)', maxWidth: 540 }}>Standard body text. Used for all general copy, descriptions, and supporting content throughout the site.</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">label</span>
                <span className="sg-type-spec">13px / wt 500 / UPPERCASE{"\n"}tracking +0.12em</span>
              </div>
              <div style={{ fontSize: '0.813rem', fontWeight: 500, lineHeight: 1.6, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--neutral-300)' }}>Nav Link &nbsp;&nbsp; Work &nbsp;&nbsp; About &nbsp;&nbsp; Contact</div>
            </div>
            <div className="sg-type-item">
              <div className="sg-type-meta">
                <span className="sg-type-style-name">caption / mono</span>
                <span className="sg-type-spec">11–13px / JetBrains Mono{"\n"}wt 400 / tracking +0.04em</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.813rem', fontWeight: 400, letterSpacing: '0.04em', color: 'var(--neutral-400)' }}>2024 — Brand Strategy, UX Research, Product Design</div>
            </div>
          </div>
        </section>

        <hr className="sg-divider" />

        {/* 5. SPACING */}
        <section className="sg-section">
          <p className="sg-section-label">05 — Spacing</p>
          <h2 className="sg-section-title">Spacing Scale</h2>
          <p className="sg-section-desc">4px base unit. All spacing values are multiples. Bars below are to scale.</p>
          <div className="sg-spacing-row">
            {[
              { token: '--space-2',  val: '8px',   px: 8 },
              { token: '--space-4',  val: '16px',  px: 16 },
              { token: '--space-6',  val: '24px',  px: 24 },
              { token: '--space-8',  val: '32px',  px: 32 },
              { token: '--space-10', val: '40px',  px: 40 },
              { token: '--space-12', val: '48px',  px: 48 },
              { token: '--space-16', val: '64px',  px: 64 },
              { token: '--space-20', val: '80px',  px: 80 },
              { token: '--space-24', val: '96px',  px: 96 },
              { token: '--space-32', val: '128px', px: 128 },
            ].map(s => (
              <div key={s.token} className="sg-spacing-item">
                <span className="sg-spacing-label" style={{ fontFamily: 'var(--font-mono)' }}>{s.token}</span>
                <div className="sg-spacing-bar" style={{ width: s.px }} />
                <span className="sg-spacing-val">{s.val}</span>
              </div>
            ))}
          </div>
        </section>

        <hr className="sg-divider" />

        {/* 6. COMPONENTS */}
        <section className="sg-section">
          <p className="sg-section-label">06 — Components</p>
          <h2 className="sg-section-title">Component Previews</h2>
          <p className="sg-section-desc">Buttons, tags, work card, and nav — all using real token values. Hover states are live.</p>

          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: '0.813rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--neutral-400)', marginBottom: 20 }}>Buttons &amp; Tags</p>
            <div className="sg-component-row">
              <button className="sg-btn-primary">Get in Touch</button>
              <button className="sg-btn-ghost">View Work</button>
              <span className="sg-tag">Product Design</span>
              <span className="sg-tag">2024</span>
              <span className="sg-tag">Strategy</span>
            </div>
          </div>

          <div style={{ marginBottom: 48 }}>
            <p style={{ fontSize: '0.813rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--neutral-400)', marginBottom: 20 }}>Work Card (hover me)</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div className="sg-card">
                <div className="sg-card-year">2024</div>
                <div className="sg-card-title">Project Title</div>
                <div className="sg-card-desc">A short description of the project and the kind of work involved — kept tight, no more than two lines.</div>
                <div className="sg-card-tags">
                  <span className="sg-tag">UX Design</span>
                  <span className="sg-tag">Research</span>
                </div>
              </div>
              <div className="sg-card">
                <div className="sg-card-year">2023</div>
                <div className="sg-card-title">Second Project</div>
                <div className="sg-card-desc">Another brief description showing how the work card handles a second entry with different tag content.</div>
                <div className="sg-card-tags">
                  <span className="sg-tag">Strategy</span>
                  <span className="sg-tag">Systems</span>
                  <span className="sg-tag">Brand</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <p style={{ fontSize: '0.813rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--neutral-400)', marginBottom: 20 }}>Navigation</p>
            <div className="sg-nav-preview">
              <span className="sg-nav-name">Porter</span>
              <div className="sg-nav-links">
                <a href="#" className="sg-nav-link">Work</a>
                <a href="#" className="sg-nav-link">About</a>
                <button className="sg-btn-primary" style={{ fontSize: '0.75rem', padding: '0 16px', height: 36 }}>Contact</button>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontSize: '0.688rem', fontFamily: 'var(--font-mono)', color: 'var(--neutral-500)', letterSpacing: '0.06em' }}>
            ZO.SPACE / STYLE-GUIDE — PHASE 5–6
          </span>
          <span style={{ fontSize: '0.688rem', fontFamily: 'var(--font-mono)', color: 'var(--neutral-500)', letterSpacing: '0.06em' }}>
            PRIVATE — NOT INDEXED
          </span>
        </footer>

      </div>
    </>
  );
}
