import { useEffect, useRef, useCallback } from 'react'
import Head from 'next/head'

export default function CataloguePage() {
  const navContainerRef = useRef(null)
  const pagesRef = useRef([])
  const dotsRef = useRef([])

  const setPageRef = useCallback((el, idx) => {
    pagesRef.current[idx] = el
  }, [])

  const animateCounter = useCallback((el) => {
    const target = +el.getAttribute('data-count')
    let startTs = null
    const duration = 2000
    const step = (ts) => {
      if (!startTs) startTs = ts
      const progress = Math.min((ts - startTs) / duration, 1)
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      el.textContent = Math.floor(ease * target)
      if (progress < 1) requestAnimationFrame(step)
      else el.textContent = target
    }
    requestAnimationFrame(step)
  }, [])

  useEffect(() => {
    document.documentElement.classList.add('catalogue-active')
    return () => document.documentElement.classList.remove('catalogue-active')
  }, [])

  useEffect(() => {
    const pages = pagesRef.current.filter(Boolean)
    const container = navContainerRef.current
    if (!container) return

    /* build nav dots */
    container.innerHTML = ''
    const dots = []
    pages.forEach((page, i) => {
      const dot = document.createElement('div')
      dot.className = i === 0 ? 'cat-nav-dot active' : 'cat-nav-dot'
      dot.addEventListener('click', () =>
        page.scrollIntoView({ behavior: 'smooth' })
      )
      container.appendChild(dot)
      dots.push(dot)
    })
    dotsRef.current = dots

    /* page observer for nav sync */
    const pageObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = pages.indexOf(entry.target)
            dots.forEach((d) => d.classList.remove('active'))
            if (dots[idx]) dots[idx].classList.add('active')
          }
        })
      },
      { threshold: 0.3 }
    )
    pages.forEach((p) => pageObs.observe(p))

    /* counter observer */
    const counters = document.querySelectorAll('[data-count]')
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target)
            counterObs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )
    counters.forEach((el) => counterObs.observe(el))

    /* step hover interaction */
    const steps = document.querySelectorAll('.cat-step-card')
    steps.forEach((step) => {
      step.addEventListener('mouseenter', () => {
        steps.forEach((s) => s.classList.remove('active'))
        step.classList.add('active')
      })
    })

    return () => {
      pageObs.disconnect()
      counterObs.disconnect()
    }
  }, [animateCounter])

  return (
    <>
      <Head>
        <title>Brand Authority Builders · Premium Data Catalogue</title>
        <meta
          name="description"
          content="Precision-led B2B Growth. An elite repository engineered with a redundant verification layer for uncompromising data quality and deliverability."
        />
      </Head>

      {/* ── scoped catalogue styles ── */}
      <style jsx global>{`
        /* Override global body styles for catalogue page */
        html.catalogue-active,
        html.catalogue-active body {
          overflow-x: hidden !important;
          max-width: 100% !important;
          background-color: #050505 !important;
          color: #f0f0f0 !important;
          font-family: 'Outfit', sans-serif !important;
          overflow-y: scroll !important;
          scroll-snap-type: y mandatory !important;
          -webkit-font-smoothing: antialiased !important;
          -ms-overflow-style: none !important;
          scrollbar-width: none !important;
        }
        html.catalogue-active body::-webkit-scrollbar {
          display: none !important;
        }

        /* Reset Tailwind base border/outline on all elements inside catalogue */
        .catalogue-root,
        .catalogue-root *,
        .catalogue-root *::before,
        .catalogue-root *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          border-color: transparent;
          outline: none;
        }

        .catalogue-root {
          --cat-red: #e8442a;
          --cat-obsidian: #050505;
          --cat-slate: #0a0a0c;
          --cat-glass-bg: rgba(255, 255, 255, 0.02);
          --cat-glass-border: rgba(255, 255, 255, 0.06);
          --cat-text-main: #f0f0f0;
          --cat-text-muted: #888890;
          --cat-font-display: 'Syne', sans-serif;
          --cat-font-body: 'Outfit', sans-serif;
          --cat-font-mono: 'JetBrains Mono', monospace;
          --cat-transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);

          font-family: 'Outfit', sans-serif !important;
          background-color: var(--cat-obsidian);
          color: var(--cat-text-main);
          min-height: 100vh;
        }

        /* ── Pagination dots ── */
        .cat-nav {
          position: fixed;
          left: 3rem;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          z-index: 100;
        }
        .cat-nav-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--cat-text-muted);
          transition: var(--cat-transition);
          cursor: pointer;
        }
        .cat-nav-dot.active {
          background: var(--cat-text-main);
          transform: scale(1.5);
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        }

        /* ── Floating concierge ── */
        .cat-concierge {
          position: fixed;
          bottom: 3rem;
          right: 3rem;
          background: var(--cat-glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--cat-glass-border) !important;
          padding: 1rem 2rem;
          border-radius: 100px;
          font-family: 'Syne', sans-serif !important;
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--cat-text-main);
          cursor: pointer;
          transition: var(--cat-transition);
          z-index: 100;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cat-concierge:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-3px);
        }
        .cat-concierge-dot {
          width: 8px;
          height: 8px;
          background: var(--cat-red);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--cat-red);
        }

        /* ── Page sections ── */
        .cat-page {
          height: 100vh;
          width: 100%;
          scroll-snap-align: start;
          scroll-snap-stop: always;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 4rem 8rem;
        }

        /* ── Typography ── */
        .cat-sub-label {
          font-family: 'JetBrains Mono', monospace !important;
          color: var(--cat-red);
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 0.75rem;
          margin-bottom: 2rem;
          display: block;
        }
        .cat-display-title {
          font-family: 'Syne', sans-serif !important;
          font-size: clamp(3rem, 6vw, 7rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.03em;
          margin-bottom: 2rem;
        }
        .cat-section-title {
          font-family: 'Syne', sans-serif !important;
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          font-weight: 700;
          line-height: 1;
          margin-bottom: 1.5rem;
          letter-spacing: -0.02em;
        }

        /* ── Grid layout ── */
        .cat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          max-width: 1400px;
          width: 100%;
          align-items: center;
        }

        .cat-cover-img {
  width: 100%;
  max-width: 520px;
  height: 420px;
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

        /* ── Ambient glow ── */
        .cat-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          background: var(--cat-red);
          filter: blur(150px);
          opacity: 0.03;
          border-radius: 50%;
          pointer-events: none;
        }

        /* ── Page backgrounds ── */
        .cat-page-cover {
          background: radial-gradient(
            circle at 70% 30%,
            #151010 0%,
            var(--cat-obsidian) 60%
          );
        }
        .cat-page-intelligence {
          background: var(--cat-obsidian);
        }
        .cat-page-waterfall {
          background: var(--cat-slate);
        }
        .cat-page-tools {
          background: var(--cat-obsidian);
        }
        .cat-page-pricing {
          background: radial-gradient(
            circle at 50% 0%,
            #151010 0%,
            var(--cat-obsidian) 80%
          );
        }

        /* ── Glass fiche ── */
        .cat-fiche {
          background: var(--cat-glass-bg);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid var(--cat-glass-border) !important;
          border-radius: 24px;
          width: 100%;
          max-width: 1200px;
          height: 70vh;
          display: flex;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
        }
        .cat-fiche-left,
        .cat-fiche-right {
          flex: 1;
          padding: 5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .cat-fiche-left {
          border-right: 1px solid var(--cat-glass-border) !important;
        }
        .cat-fiche-right {
          background: radial-gradient(
            circle at center,
            rgba(232, 68, 42, 0.05) 0%,
            transparent 70%
          );
          align-items: center;
        }

        /* ── Step cards ── */
        .cat-step-card {
          padding: 2rem;
          border-bottom: 1px solid var(--cat-glass-border) !important;
          transition: var(--cat-transition);
          opacity: 0.5;
          cursor: pointer;
        }
        .cat-step-card:hover,
        .cat-step-card.active {
          opacity: 1;
          border-bottom-color: var(--cat-red) !important;
        }
        .cat-step-number {
          font-family: 'JetBrains Mono', monospace !important;
          color: var(--cat-red);
          font-size: 0.85rem;
          margin-bottom: 1rem;
        }
        .cat-step-title {
          font-family: 'Syne', sans-serif !important;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        /* ── Feature cards ── */
        .cat-feature-card {
          background: var(--cat-glass-bg);
          border: 1px solid var(--cat-glass-border) !important;
          border-radius: 16px;
          padding: 2rem;
          backdrop-filter: blur(10px);
          margin-bottom: 1rem;
        }
        .cat-feature-card h3 {
          font-family: 'Syne', sans-serif !important;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        /* ── Pricing ── */
        .cat-pricing-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 1000px;
          margin-top: 2rem;
        }
        .cat-pricing-card {
          background: var(--cat-glass-bg);
          backdrop-filter: blur(20px);
          border: 1px solid var(--cat-glass-border) !important;
          border-radius: 16px;
          padding: 2rem;
          transition: var(--cat-transition);
          position: relative;
        }
        .cat-pricing-card:hover {
          border-color: var(--cat-red) !important;
          transform: translateY(-5px);
        }
        .cat-pricing-card.featured {
          background: linear-gradient(
            180deg,
            rgba(232, 68, 42, 0.05) 0%,
            rgba(0, 0, 0, 0) 100%
          );
          border-color: rgba(232, 68, 42, 0.3) !important;
        }
        .cat-pricing-price {
          font-family: 'Syne', sans-serif !important;
          font-size: 3rem;
          font-weight: 700;
          color: var(--cat-text-main);
          margin: 0.5rem 0;
          line-height: 1;
        }
        .cat-pricing-price span {
          font-size: 1rem;
          color: var(--cat-text-muted);
          font-family: 'Outfit', sans-serif !important;
          font-weight: 400;
        }
        .cat-pricing-features {
          list-style: none;
          margin-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }
        .cat-pricing-features li {
          font-size: 0.9rem;
          color: var(--cat-text-muted);
          display: flex;
          align-items: flex-start;
          gap: 10px;
          line-height: 1.4;
        }
        .cat-pricing-features li::before {
          content: '✦';
          color: var(--cat-red);
          font-size: 0.8rem;
          margin-top: 2px;
        }

        /* ── Image placeholders ── */
        .cat-img-placeholder {
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px dashed var(--cat-glass-border) !important;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'JetBrains Mono', monospace !important;
          font-size: 0.8rem;
          color: var(--cat-text-muted);
          text-align: center;
          padding: 2rem;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .cat-page {
            padding: 4rem 4rem;
          }
          .cat-grid {
            gap: 2rem;
          }
          .cat-fiche-left,
          .cat-fiche-right {
            padding: 3rem;
          }
        }

        @media (max-width: 768px) {
          html.catalogue-active body {
            scroll-snap-type: none !important;
          }
          .cat-page {
            display: block;
            height: auto !important;
            min-height: 100dvh;
            padding: 5.5rem 1.5rem 4rem !important;
          }
          .cat-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .cat-pricing-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .cat-nav {
            top: auto;
            bottom: 1.5rem;
            left: 50%;
            transform: translateX(-50%);
            flex-direction: row;
            background: rgba(10, 10, 12, 0.9);
            padding: 0.8rem 1.5rem;
            border-radius: 50px;
            backdrop-filter: blur(10px);
            border: 1px solid var(--cat-glass-border) !important;
          }
          .cat-concierge {
            top: 1rem;
            bottom: auto;
            right: 1rem;
            padding: 0.5rem 0.9rem;
            font-size: 0.65rem;
            gap: 6px;
          }
          .cat-fiche {
            height: auto;
            flex-direction: column;
            border-radius: 16px;
          }
          .cat-fiche-left {
            border-right: none !important;
            border-bottom: 1px solid var(--cat-glass-border) !important;
            padding: 2rem;
          }
          .cat-fiche-right {
            padding: 2rem;
          }
          .cat-img-placeholder {
            min-height: 200px;
          }

          .cat-cover-img {
  width: 100%;
  max-width: 320px;
  height: 260px;
  margin: 0 auto;
}
  .cat-page-cover .cat-grid {
  gap: 1rem;
  align-items: center;
}

.cat-display-title {
  font-size: clamp(2.2rem, 10vw, 3.2rem);
  line-height: 0.92;
  letter-spacing: -0.05em;
  word-break: break-word;
}
          .cat-tools-img {
            min-height: 180px !important;
            max-height: 220px;
            margin-bottom: 1.5rem !important;
          }
          .cat-step-card {
            padding: 1.25rem 0;
            opacity: 1;
          }
          .cat-step-card:hover,
          .cat-step-card.active {
            opacity: 1;
          }
          .cat-feature-card {
            padding: 1.25rem;
            margin-bottom: 0.75rem;
          }
          .cat-section-title {
            font-size: clamp(1.9rem, 8vw, 2.5rem);
          }
          .cat-display-title {
            font-size: clamp(2.4rem, 10vw, 3.5rem);
          }
          .cat-pricing-price {
            font-size: 2.4rem;
          }
          .cat-page-pricing {
            padding-bottom: 6rem !important;
          }
          .cat-pricing-card {
            padding: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .cat-page {
            padding: 5rem 1rem 3.5rem !important;
          }
          .cat-concierge {
            top: 0.75rem;
            right: 0.75rem;
            padding: 0.4rem 0.75rem;
            font-size: 0.6rem;
          }
          .cat-concierge-dot {
            width: 6px;
            height: 6px;
          }
          .cat-display-title {  font-size: clamp(1.8rem, 10vw, 2.5rem);  line-height: 0.95;}
          .cat-section-title {
            font-size: clamp(1.6rem, 8.5vw, 2rem);
            margin-bottom: 1rem;
          }
          .cat-sub-label {
            font-size: 0.65rem;
            margin-bottom: 1.25rem;
          }
          .cat-fiche-left,
          .cat-fiche-right {
            padding: 1.5rem;
          }
          .cat-cover-img {
  max-width: 260px;
  height: 210px;
}
          .cat-tools-img {
            min-height: 150px !important;
            max-height: 190px;
          }
          .cat-step-title {
            font-size: 1.2rem;
          }
          .cat-pricing-price {
            font-size: 2rem;
          }
          .cat-feature-card h3 {
            font-size: 1.2rem;
          }
          .cat-pricing-grid {
            margin-top: 1rem;
          }
          .cat-page-pricing {
            padding-bottom: 5rem !important;
          }
        }
      `}</style>

      <div className="catalogue-root">
        <div className="cat-nav" ref={navContainerRef} />

        <div className="cat-concierge">
          <div className="cat-concierge-dot" />
          Manual Data Concierge
        </div>

        {/* ── COVER ── */}
        {/* <section
          className="cat-page cat-page-cover"
          ref={(el) => setPageRef(el, 0)}
        >
          <div className="cat-glow" style={{ top: '-10%', right: '-10%' }} />
          <div className="cat-grid">
            <div>
              <span className="cat-sub-label">Brand Authority Builders</span>
              <h1 className="cat-display-title">
                B2B Data
                <br />
                Enrichment
                <br />
                Suite.
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                  color: 'var(--cat-text-muted)',
                  maxWidth: 450,
                  lineHeight: 1.6,
                }}
              >
                Precision-led B2B Growth. An elite repository engineered with a
                redundant verification layer for uncompromising data quality and
                deliverability.
              </p>
            </div>
            <div className="cat-cover-img" style={{ height: '100%', minHeight: 400 }}>
              <img
                src="/images/image-1.png"
                alt="Brand Hero"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 18 }}
              />
            </div>
          </div>
        </section> */}

        <section
          className="cat-page cat-page-cover"
          ref={(el) => setPageRef(el, 0)}
        >
          <div className="cat-glow" style={{ top: '-10%', right: '-10%' }} />
          <div className="cat-grid">
            <div>
              <span className="cat-sub-label">Brand Authority Builders</span>
              <h1 className="cat-display-title">
                B2B Data
                <br />
                Enrichment
                <br />
                Suite.
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                  color: 'var(--cat-text-muted)',
                  maxWidth: 450,
                  lineHeight: 1.6,
                }}
              >
                Precision-led B2B Growth. An elite repository engineered with a
                redundant verification layer for uncompromising data quality and
                deliverability.
              </p>
            </div>
            <div className="cat-cover-img" style={{ height: '100%', minHeight: 400 }}>
              <img
                src="/images/image-1.png"
                alt="Brand Hero"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 18 }}
              />
            </div>
          </div>
        </section>
        
        {/* ── INTELLIGENCE ── */}
        <section
          className="cat-page cat-page-intelligence"
          ref={(el) => setPageRef(el, 1)}
        >
          <div className="cat-fiche">
            <div className="cat-fiche-left">
              <span className="cat-sub-label">01 / The Engine (USP)</span>
              <h2 className="cat-section-title">
                Freshness-First
                <br />
                Logic.
              </h2>
              <p
                style={{
                  color: 'var(--cat-text-muted)',
                  lineHeight: 1.6,
                  maxWidth: 400,
                }}
              >
                Data decay is the enemy of revenue. Our core database operates
                on strict refresh cycles:{' '}
                <strong>20 days for Emails</strong> and{' '}
                <strong>45 days for Phone Numbers</strong>, ensuring absolute
                precision.
              </p>
            </div>
            <div className="cat-fiche-right">
              <div style={{ textAlign: 'center' }}>
                <div
                  data-count="700"
                  style={{
                    fontFamily: 'var(--cat-font-display)',
                    fontSize: 'clamp(4rem, 15vw, 6rem)',
                    fontWeight: 800,
                    background:
                      'linear-gradient(180deg, #fff 0%, #666 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  0
                </div>
                <div
                  style={{
                    fontFamily: 'var(--cat-font-mono)',
                    fontSize: '0.85rem',
                    color: 'var(--cat-text-muted)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Million+ Contact Database
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WATERFALL ── */}
        <section
          className="cat-page cat-page-waterfall"
          ref={(el) => setPageRef(el, 2)}
        >
          <div
            className="cat-glow"
            style={{ bottom: '-20%', left: '10%' }}
          />
          <div className="cat-grid">
            <div>
              <span className="cat-sub-label">02 / Architecture</span>
              <h2 className="cat-section-title">
                Redundant
                <br />
                Verification
                <br />
                Layer.
              </h2>
              <p
                style={{
                  color: 'var(--cat-text-muted)',
                  marginBottom: '2rem',
                }}
              >
                When internal data fails our strict freshness threshold, the
                system triggers our elite multi-vendor API waterfall.
              </p>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div className="cat-step-card active">
                <div className="cat-step-number">STEP 01: FRESHNESS CHECK</div>
                <div className="cat-step-title">Internal Validation</div>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  The system scans the 700M+ DB. If data exceeds the 20/45 day
                  limit, it is temporarily restricted.
                </p>
              </div>
              <div className="cat-step-card">
                <div className="cat-step-number">
                  STEP 02: MULTI-VENDOR API
                </div>
                <div className="cat-step-title">Third-Party Waterfall</div>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  We instantly ping 20+ top global data vendors to source the
                  most recently updated contact coordinates.
                </p>
              </div>
              <div className="cat-step-card">
                <div className="cat-step-number">STEP 03: THE FINAL GATE</div>
                <div className="cat-step-title">Deliverability Test</div>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  Before frontend delivery, emails undergo zero-bounce
                  validation to guarantee inbox placement.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── TOOLS ── */}
        <section
          className="cat-page cat-page-tools"
          ref={(el) => setPageRef(el, 3)}
        >
          <div className="cat-grid">
            <div>
              <span className="cat-sub-label">03 / The Interface</span>
              <h2 className="cat-section-title">
                Integrated
                <br />
                Workflow.
              </h2>
              <p
                style={{
                  color: 'var(--cat-text-muted)',
                  marginBottom: '1.5rem',
                }}
              >
                From single prospect views to mass operations, the suite
                adapts.
              </p>
              <div
                className="cat-tools-img"
                style={{
                  height: '100%',
                  minHeight: 250,
                  marginBottom: '2rem',
                }}
              >
                <img
                  src="/images/image-2.jpeg"
                  alt="Dashboard Overview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 18 }}
                />
              </div>
            </div>
            <div>
              <div className="cat-feature-card">
                <div className="cat-step-number">CHROME EXTENSION</div>
                <h3>Single Data Enrichment</h3>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  Fetch verified emails and phone numbers directly while
                  viewing a prospect&apos;s LinkedIn profile. Missing critical
                  intel? Escalate via our{' '}
                  <strong>Manual Concierge</strong>.
                </p>
              </div>
              <div className="cat-feature-card">
                <div className="cat-step-number">SALES NAVIGATOR</div>
                <h3>Bulk Scraper Tool</h3>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  Filter your required leads on LinkedIn Sales Nav, scrape, and
                  seamlessly redirect to the Command Center for bulk
                  enrichment. Capable of up to{' '}
                  <strong>25,000 monthly exports</strong>.
                </p>
              </div>
              <div className="cat-feature-card">
                <div className="cat-step-number">THE COMMAND CENTER</div>
                <h3>Dashboard Navigations</h3>
                <p
                  style={{
                    color: 'var(--cat-text-muted)',
                    fontSize: '0.9rem',
                  }}
                >
                  <strong>Overview:</strong> Global metrics &amp; credit
                  tracking. <br />
                  <strong>Profiles:</strong> Complete history of single Chrome
                  fetches. <br />
                  <strong>Bulk Runs:</strong> Mass scrape history.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section
          className="cat-page cat-page-pricing"
          ref={(el) => setPageRef(el, 4)}
        >
          <div style={{ width: '100%', maxWidth: 1200, margin: '0 auto' }}>
            <span className="cat-sub-label">
              04 / Transparent Investment
            </span>
            <h2 className="cat-section-title">Pricing Structures.</h2>

            <div className="cat-pricing-grid">
              <div className="cat-pricing-card">
                <div className="cat-step-number">STANDARD VOLUME</div>
                <div className="cat-pricing-price">
                  ₹25<span> / contact</span>
                </div>
                <ul className="cat-pricing-features">
                  <li>For requirements ≤ 1,000 Contacts</li>
                  <li>Includes Email &amp; Phone Enrichment</li>
                  <li>Access to Extension &amp; Dashboard</li>
                </ul>
              </div>

              <div className="cat-pricing-card">
                <div className="cat-step-number">HIGH VOLUME</div>
                <div className="cat-pricing-price">
                  ₹20<span> / contact</span>
                </div>
                <ul className="cat-pricing-features">
                  <li>For requirements &gt; 1,000 Contacts</li>
                  <li>Includes Email &amp; Phone Enrichment</li>
                  <li>Priority Waterfall API Access</li>
                </ul>
              </div>

              <div className="cat-pricing-card featured">
                <div className="cat-step-number">SCALING VOLUME</div>
                <div className="cat-pricing-price">
                  ₹17<span> / contact</span>
                </div>
                <ul className="cat-pricing-features">
                  <li>For requirements &gt; 3,000 Contacts</li>
                  <li>Includes Email &amp; Phone Enrichment</li>
                  <li>
                    <strong>Bonus:</strong> Free LinkedIn Sales Nav Sub
                  </li>
                </ul>
              </div>

              <div className="cat-pricing-card">
                <div className="cat-step-number">ENTERPRISE VOLUME</div>
                <div
                  className="cat-pricing-price"
                  style={{ fontSize: '2.2rem' }}
                >
                  Contact Sales
                </div>
                <ul className="cat-pricing-features">
                  <li>For requirements of 5,000+ Credits</li>
                  <li>Strategic Enterprise Tier pricing</li>
                  <li>Dedicated Manual Concierge bandwidth</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
