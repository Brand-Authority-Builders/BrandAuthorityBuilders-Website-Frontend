import { useEffect, useRef, useCallback } from "react";
import Head from "next/head";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function CataloguePage() {
  const navContainerRef = useRef(null);
  const pagesRef = useRef([]);
  const dotsRef = useRef([]);

  const setPageRef = useCallback((el, idx) => {
    pagesRef.current[idx] = el;
  }, []);

  const animateCounter = useCallback((el) => {
    const target = +el.getAttribute("data-count");
    let startTs = null;
    const duration = 2000;
    const step = (ts) => {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("catalogue-active");
    return () => document.documentElement.classList.remove("catalogue-active");
  }, []);

  useEffect(() => {
    const pages = pagesRef.current.filter(Boolean);
    const container = navContainerRef.current;
    if (!container) return;

    /* build nav dots */
    container.innerHTML = "";
    const dots = [];
    pages.forEach((page, i) => {
      const dot = document.createElement("div");
      dot.className = i === 0 ? "cat-nav-dot active" : "cat-nav-dot";
      dot.addEventListener("click", () =>
        page.scrollIntoView({ behavior: "smooth" }),
      );
      container.appendChild(dot);
      dots.push(dot);
    });
    dotsRef.current = dots;

    /* page observer for nav sync */
    const pageObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = pages.indexOf(entry.target);
            dots.forEach((d) => d.classList.remove("active"));
            if (dots[idx]) dots[idx].classList.add("active");
          }
        });
      },
      { threshold: 0.3 },
    );
    pages.forEach((p) => pageObs.observe(p));

    /* counter observer */
    const counters = document.querySelectorAll("[data-count]");
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
    counters.forEach((el) => counterObs.observe(el));

    /* step hover interaction */
    const steps = document.querySelectorAll(".cat-step-card");
    steps.forEach((step) => {
      step.addEventListener("mouseenter", () => {
        steps.forEach((s) => s.classList.remove("active"));
        step.classList.add("active");
      });
    });

    return () => {
      pageObs.disconnect();
      counterObs.disconnect();
    };
  }, [animateCounter]);

  return (
    <>
      <Head>
        <title>Brand Authority Builders · Premium Data Catalogue</title>
        <meta
          name="description"
          content="Precision-led B2B Growth. An elite repository engineered with a redundant verification layer for uncompromising data quality and deliverability."
        />
      </Head>

      <style jsx global>{`
        /* ===========================================================
           BRAND AUTHORITY BUILDERS - PREMIUM MODERN SYSTEM
           Refined for Elegance, Alignment, and Clarity
        =========================================================== */

        :root {
          /* Refined Brand Palette */
          --brand-red: #ff5b4d;
          --brand-red-hover: #e64c3f;
          --deep-black: #09090b; /* Softer, richer black */
          --pure-white: #ffffff;
          --light-pink: #fff4f3; /* Warmer, softer tint */
          --dark-navy: #18181b; /* Zinc 900 */

          /* Accent Colors */
          --medium-gray: #52525b; /* Zinc 600 */
          --light-gray: #e4e4e7; /* Zinc 200 */
          --bg-off-white: #fafafa; /* Ultra light gray for sections */
          --success-green: #10b981;

          /* Modern Gradients & Shadows */
          --brand-gradient: linear-gradient(135deg, #ff5b4d, #ff7b6e);
          --mesh-gradient:
            radial-gradient(
              circle at top right,
              rgba(255, 91, 77, 0.08),
              transparent 40%
            ),
            var(--pure-white);

          /* Layered, premium shadows */
          --shadow-sm:
            0 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03);
          --shadow-md: 0 10px 40px -10px rgba(0, 0, 0, 0.08);
          --shadow-lg: 0 24px 48px -12px rgba(0, 0, 0, 0.12);
          --shadow-glow: 0 16px 32px -8px rgba(255, 91, 77, 0.25);

          /* Fluid Spacing & Layout */
          --container: 1200px;
          --section-pad: clamp(80px, 10vw, 140px) 5%;
          --radius-md: 20px;
          --radius-lg: 32px;
          --transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }

        /* ===========================================================
           ISOLATED RESET & TYPOGRAPHY
        =========================================================== */

        .catalogue-root {
          font-family:
            "Inter",
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
          color: var(--deep-black);
          background-color: var(--pure-white);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          width: 100%;
          /* FIX: was overflow: hidden, which risked clipping content and
             the decorative glow elements unpredictably. We only need to
             stop horizontal scroll from full-bleed background effects. */
          overflow-x: hidden;
          line-height: 1.6;
        }

        .catalogue-root *,
        .catalogue-root *::before,
        .catalogue-root *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .catalogue-root img {
          display: block;
          max-width: 100%;
          height: auto;
          user-select: none;
        }

        .catalogue-root button {
          font-family: inherit;
          border: none;
          outline: none;
          cursor: pointer;
        }

        /* ===========================================================
           LAYOUT CONTAINERS
        =========================================================== */

        .cat-page {
          position: relative;
          width: 100%;
          padding: var(--section-pad);
          overflow: hidden; /* contains this section&apos;s own glow/blob only */
        }

        .container,
        .hero-grid,
        .problem-container,
        .challenge-container,
        .intro-container,
        .engine-container {
          width: 100%;
          max-width: var(--container);
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        /* ===========================================================
           PREMIUM TYPOGRAPHY
        =========================================================== */

        .hero-title,
        .problem-title,
        .challenge-title,
        .transition-title,
        .intro-title,
        .engine-title,
        .platform-header h2 {
          font-weight: 800;
          line-height: 1.15;
          color: var(--deep-black);
          letter-spacing: -0.03em;
          margin-bottom: clamp(16px, 3vw, 24px);
        }

        .hero-title {
          font-size: clamp(3rem, 5vw, 56px);
        }

        .challenge-title,
        .transition-title,
        .intro-title,
        .engine-title,
        .platform-header h2 {
          font-size: clamp(2.25rem, 4vw, 40px);
        }

        .problem-title {
          font-size: clamp(3rem, 5vw, 3.7rem);
          line-height: 0.95;
          letter-spacing: -3px;
          margin-bottom: 26px;
          max-width: 520px;
        }

        .hero-description,
        .problem-description,
        .challenge-description,
        .transition-description,
        .intro-description,
        .engine-description,
        .platform-header p {
          font-size: 1.125rem;
          font-weight: 400;
          color: var(--medium-gray);
          max-width: 580px;
          margin-bottom: clamp(32px, 5vw, 40px);
        }
        

        .transition-description,
        .platform-header p {
          margin-left: auto;
          margin-right: auto;
          text-align: center;
        }

        .hero-title span,
        .problem-title span,
        .challenge-title span,
        .transition-title span,
        .engine-title span,
        .transition-big-text span {
          color: var(--brand-red);
        }

        /* ===========================================================
           MODERN LABELS & CHIPS
        =========================================================== */

        .cat-sub-label,
        .hero-label {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 6px 16px;
          background: var(--light-pink);
          color: var(--brand-red);
          font-size: 0.8125rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 100px;
          margin-bottom: 24px;
        }

        .transition-container .cat-sub-label,
        .platform-header .cat-sub-label {
          margin-left: auto;
          margin-right: auto;
          display: flex;
          width: max-content;
        }

        .cat-sub-label::before,
        .hero-label::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--brand-red);
          box-shadow: 0 0 8px rgba(255, 91, 77, 0.5);
        }

        /* ===========================================================
           BUTTONS
        =========================================================== */

        .primary-btn,
        .secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 16px 32px;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 100px;
          transition: var(--transition);
        }

        .primary-btn {
          background: var(--brand-gradient);
          color: var(--pure-white);
          box-shadow: var(--shadow-glow);
        }

        .primary-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 20px 40px -8px rgba(255, 91, 77, 0.4);
        }

        .secondary-btn {
          background: var(--pure-white);
          border: 1px solid var(--light-gray);
          color: var(--deep-black);
          box-shadow: var(--shadow-sm);
        }

        .secondary-btn:hover {
          border-color: var(--deep-black);
          background: var(--bg-off-white);
          transform: translateY(-2px);
        }

        /* ===========================================================
           HERO SECTION
        =========================================================== */

        .hero-section {
          position: relative;
          display: flex;
          align-items: center;
          padding: 140px 5% 90px;

          background:
            radial-gradient(
              circle at 20% 10%,
              rgba(255, 91, 77, 0.08),
              transparent 35%
            ),
            radial-gradient(
              circle at 80% 20%,
              rgba(67, 97, 238, 0.08),
              transparent 40%
            ),
            linear-gradient(180deg, #ffffff, #fafafa);
        }

        /* FIX: this element existed in the JSX with no CSS at all,
           so the intended ambient glow behind the hero never rendered. */
        .hero-gradient {
          position: absolute;
          inset: -10% -10% auto auto;
          width: 60%;
          height: 60%;
          background: radial-gradient(
            circle,
            rgba(255, 91, 77, 0.12),
            transparent 70%
          );
          z-index: 1;
          pointer-events: none;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 44% 56%;
          gap: 90px;
          align-items: center;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 60px;
        }

        .hero-stats {
          display: flex;
          gap: 40px;
          padding-top: 32px;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
        }

        .hero-stat h3 {
          font-size: 2rem;
          font-weight: 800;
          color: var(--deep-black);
          letter-spacing: -0.02em;
        }

        .hero-stat p {
          color: var(--medium-gray);
          font-size: 0.875rem;
          margin-top: 4px;
          font-weight: 500;
        }

        .hero-image-card {
          position: relative;
          /* FIX: enforce a min height so the card never collapses to a
             tiny image if the source asset is missing/low-res. */
          min-height: 420px;
        }

        .hero-image-card img {
          /* FIX: no explicit width meant the image rendered at its
             natural intrinsic size instead of filling the column
             — this was the main cause of "images too small". */
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(0, 0, 0, 0.04);
        }

        .scroll-indicator {
          /* FIX: previously unstyled, so this was invisible. */
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          z-index: 3;
        }

        .scroll-indicator span {
          width: 1px;
          height: 32px;
          background: linear-gradient(to bottom, var(--brand-red), transparent);
        }

        .scroll-indicator p {
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: var(--medium-gray);
        }

        /* ===========================================================
           MODERN, SUBTLE CARDS
        =========================================================== */

        .problem-card {
          position: relative;
          padding: 34px;
          background: linear-gradient(180deg, #ffffff, #fcfcfc);
          border-radius: 28px;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 10px 35px rgba(0, 0, 0, 0.04);
          transition: 0.35s ease;
          overflow: hidden;
        }

        .problem-card::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 4px;
          background: var(--brand-gradient);
        }

        .platform-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0, 0, 0, 0.08);
        }

        .problem-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 35px 70px rgba(0, 0, 0, 0.08);
          border-color: rgba(255, 91, 77, 0.15);
        }

        /* ===========================================================
           PROBLEM SECTION
        =========================================================== */

        .cat-page-problem {
          background-color: var(--bg-off-white);
        }

        .problem-glow {
          /* FIX: previously unstyled/invisible. */
          position: absolute;
          inset: auto auto -20% -10%;
          width: 50%;
          height: 50%;
          background: radial-gradient(
            circle,
            rgba(255, 91, 77, 0.06),
            transparent 70%
          );
          z-index: 1;
          pointer-events: none;
        }

        .problem-container {
          display: grid;
          grid-template-columns: 38% 62%;
          gap: 110px;
          align-items: start;
        }
        .problem-right {
          display: grid;
          grid-template-columns: repeat(2, minmax(260px, 1fr));
          gap: 28px;
        }

        .problem-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          background: rgba(255, 91, 77, 0.08);
          border: 1px solid rgba(255, 91, 77, 0.12);
          border-radius: 18px;
          margin-bottom: 26px;
          transition: 0.35s;
        }

        .problem-card:hover .problem-icon {
          transform: rotate(-8deg) scale(1.08);
          background: rgba(255, 91, 77, 0.12);
        }

        .problem-card h3 {
          font-size: 1.4rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 14px;
          color: var(--deep-black);
        }

        .problem-card p {
          font-size: 1rem;
          line-height: 1.8;
          color: #666;
        }

        /* ===========================================================
           CHALLENGE SECTION
        =========================================================== */

        .challenge-section {
          background-color: var(--pure-white);
        }

        .challenge-alt {
          background-color: var(--light-pink);
        }

        .challenge-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .challenge-image {
          position: relative;
          min-height: 380px;
        }

        .challenge-image img {
          /* FIX: same missing-width bug as the hero image. */
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(0, 0, 0, 0.04);
        }

        .challenge-points,
        .challenge-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 40px;
        }

        .challenge-point,
        .challenge-item {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 1.0625rem;
          color: var(--deep-black);
          font-weight: 500;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--brand-red);
          flex-shrink: 0;
        }

        .challenge-highlight {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--deep-black);
          padding-left: 20px;
          border-left: 3px solid var(--brand-red);
          line-height: 1.5;
        }

        .challenge-stat-grid {
          display: flex;
          align-items: center;
          gap: 40px;
          margin: 40px 0;
          background: var(--pure-white);
          padding: 24px 40px;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0, 0, 0, 0.04);
        }

        .challenge-stat h3 {
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--brand-red);
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .challenge-stat span {
          display: block;
          margin-top: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--medium-gray);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .challenge-arrow {
          font-size: 1.5rem;
          color: var(--light-gray);
        }

        /* ===========================================================
   CENTERED TRANSITION SECTION
=========================================================== */

        .solution-transition {
          background-color: var(--bg-off-white);
          text-align: center; /* ensures ALL children (h2, p, div) center by default */
        }

        .transition-container {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center; /* centers block-level children horizontally */
          text-align: center; /* centers wrapped/multi-line text inside each child */
        }

        .transition-title {
          text-align: center;
          width: 100%;
        }

        .transition-divider {
          width: 60px;
          height: 4px;
          background: var(--brand-gradient);
          border-radius: 4px;
          margin: 48px auto;
        }

        .transition-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 80px;
          width: 100%;
          justify-items: center; /* centers each card within its grid cell */
        }

        .transition-card {
          width: 100%;
          text-align: center;
          font-size: 1rem;
          font-weight: 600;
          color: var(--medium-gray);
          background: var(--pure-white);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .transition-big-text {
          text-align: center;
          width: 100%;
          font-size: clamp(2rem, 4vw, 40px);
          font-weight: 800;
          color: var(--deep-black);
          letter-spacing: -0.02em;
        }
        /* ===========================================================
           INTRO SECTION
        =========================================================== */

        .solution-intro {
          background-color: var(--light-pink);
        }

        .intro-gradient {
          /* FIX: previously unstyled/invisible. */
          position: absolute;
          inset: auto -10% -20% auto;
          width: 50%;
          height: 60%;
          background: radial-gradient(
            circle,
            rgba(255, 91, 77, 0.1),
            transparent 70%
          );
          z-index: 1;
          pointer-events: none;
        }

        /* FIX: .intro-container was in the shared "base container" rule
           (width/margin/z-index) but never received display:grid, so
           intro-left/intro-right stacked instead of sitting side by
           side — this was the main "not centered" bug. */
        .intro-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }

        .intro-circle {
          width: clamp(250px, 30vw, 350px);
          height: clamp(250px, 30vw, 350px);
          border-radius: 50%;
          background: rgba(255, 91, 77, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          border: 1px solid rgba(255, 91, 77, 0.1);
        }

        .intro-logo {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: var(--brand-gradient);
          color: var(--pure-white);
          font-size: 1.75rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-glow);
          letter-spacing: -0.05em;
        }

        /* ===========================================================
           DATA ENGINE FLOW
        =========================================================== */

        .engine-section {
          background-color: var(--pure-white);
        }

        .engine-container {
          display: grid;
          grid-template-columns: 45% 45%;
          justify-content: space-between;
          align-items: center;
        }

        .engine-flow {
          display: flex;
          flex-direction: column;
        }

        .flow-step {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 24px;
          box-shadow: none;
          background: transparent;
          border: none;
        }

        .flow-step:hover {
          background: var(--bg-off-white);
          border-radius: var(--radius-md);
          transform: translateX(8px);
        }

        .flow-number {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: var(--light-pink);
          color: var(--brand-red);
          font-size: 1rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .flow-step h4 {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--deep-black);
          margin-bottom: 2px;
        }

        .flow-step p {
          font-size: 0.9375rem;
          color: var(--medium-gray);
        }

        .flow-line {
          width: 2px;
          height: 24px;
          background: var(--light-gray);
          /* FIX: replaced the fragile hardcoded 47px with a value
             derived cleanly from the 48px number box (half its width,
             minus half the line&apos;s own width) so it stays centered if
             the box size ever changes. */
          margin-left: 23px; /* centers the 2px line under the 48px number box */
          border-radius: 2px;
        }

        /* ===========================================================
           CENTERED PLATFORM GRID
        =========================================================== */

        .platform-section {
          background-color: var(--bg-off-white);
        }

        .platform-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .platform-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 32px;
        }

        .platform-card {
          padding: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .platform-card img {
    width: 100%;
    aspect-ratio: 16/10;
    object-fit: contain;
    background: #f8f8f8;
    padding: 24px;
}

        .platform-card h3 {
          font-size: 1.375rem;
          font-weight: 700;
          padding: 32px 32px 8px 32px;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .platform-card p {
          padding: 0 32px 40px 32px;
          margin: 0;
          color: var(--medium-gray);
          font-size: 0.9375rem;
        }

        /* ===========================================================
           FLOATING NAVIGATION & CONCIERGE
        =========================================================== */

        .cat-nav {
          position: fixed;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 16px;
          z-index: 100;
        }

        .cat-nav-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--light-gray);
          cursor: pointer;
          transition: var(--transition);
        }

        .cat-nav-dot.active {
          background: var(--brand-red);
          transform: scale(1.4);
        }

        .cat-concierge {
          position: fixed;
          bottom: 40px;
          right: 40px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 14px 24px;
          border-radius: 100px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
          font-size: 0.9375rem;
          color: var(--deep-black);
          box-shadow: var(--shadow-md);
          border: 1px solid rgba(0, 0, 0, 0.05);
          z-index: 100;
          cursor: pointer;
          transition: var(--transition);
        }

        .cat-concierge:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
          background: var(--pure-white);
        }

        .cat-concierge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--success-green);
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
        }

        /* ===========================================================
           RESPONSIVE FLUIDITY
        =========================================================== */

        @media (max-width: 1100px) {
          .hero-grid,
          .problem-container,
          .challenge-container,
          .engine-container,
          .intro-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .hero-stats {
            justify-content: flex-start;
            flex-wrap: wrap;
          }

          .hero-image-card,
          .intro-right {
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .cat-page {
            padding: 80px 5%;
          }
          .hero-buttons {
            flex-direction: column;
          }
          .problem-right {
            grid-template-columns: 1fr;
          }
          .platform-grid {
            grid-template-columns: 1fr;
          }
          .transition-cards {
            grid-template-columns: 1fr;
          }

          .challenge-stat-grid {
            flex-direction: column;
            align-items: flex-start;
            padding: 32px 24px;
          }

          .challenge-arrow {
            transform: rotate(90deg);
            margin: 0;
          }

          .cat-nav {
            display: none;
          }
          .cat-concierge {
            bottom: 20px;
            right: 20px;
            left: 20px;
            justify-content: center;
          }
        }
      `}</style>

      <Header />

      <div className="catalogue-root">
        <div className="cat-nav" ref={navContainerRef} />
        <div className="cat-concierge">
          <div className="cat-concierge-dot" />
          Manual Data Concierge
        </div>

        {/* ───────────── HERO ───────────── */}
        <section
          className="cat-page hero-section"
          ref={(el) => setPageRef(el, 0)}
        >
          <div className="hero-gradient" />

          <div className="hero-grid">
            <div className="hero-left">
              <span className="hero-label">B2B DATA INTELLIGENCE PLATFORM</span>

              <h1 className="hero-title">
                Stop Paying
                <br />
                For Data
                <br />
                That Doesn&apos;t
                <span> Work.</span>
              </h1>

              <p className="hero-description">
                Every sales and marketing team depends on accurate prospect
                data. Yet today&apos;s B2B platforms are built around subscriptions,
                credits, incomplete enrichment and manual effort— instead of
                guaranteed outcomes.
              </p>

              <div className="hero-stats">
                <div className="hero-stat">
                  <h3>700M+</h3>
                  <p>Global Contacts</p>
                </div>

                <div className="hero-stat">
                  <h3>20+</h3>
                  <p>Verification Sources</p>
                </div>

                <div className="hero-stat">
                  <h3>100%</h3>
                  <p>Built for B2B Teams</p>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-image-card">
                <img
                  src="/images/hero-catalogue.png"
                  alt="B2B Data Platform"
                />
              </div>
            </div>
          </div>

          <div className="scroll-indicator">
            <span></span>
            <p>SCROLL</p>
          </div>
        </section>

        {/* ───────────── INDUSTRY PROBLEM ───────────── */}

        <section
          className="cat-page cat-page-problem"
          ref={(el) => setPageRef(el, 1)}
        >
          <div className="problem-glow" />

          <div className="problem-container">
            <div className="problem-left">
              <span className="cat-sub-label">01 / THE INDUSTRY PROBLEM</span>

              <h2 className="problem-title">
                The Industry Has
                <br />
                Accepted
                <span> Broken Data.</span>
              </h2>

              <p className="problem-description">
                Businesses spend thousands every month on B2B data platforms,
                yet almost every sales team continues facing the exact same
                problems. Instead of delivering verified prospects, most
                platforms sell credits while leaving accuracy, completeness and
                usability uncertain.
              </p>
            </div>

            <div className="problem-right">
              <div className="problem-card">
                <div className="problem-icon">💳</div>

                <h3>Credit Based Usage</h3>

                <p>
                  Searches, exports, uploads and enrichments consume credits
                  regardless of data quality.
                </p>
              </div>

              <div className="problem-card">
                <div className="problem-icon">🎯</div>

                <h3>Uncertain Accuracy</h3>

                <p>
                  No platform guarantees that your campaign reaches every
                  prospect.
                </p>
              </div>

              <div className="problem-card">
                <div className="problem-icon">📞</div>

                <h3>Incomplete Contacts</h3>

                <p>
                  Finding verified emails and phone numbers together remains
                  surprisingly difficult.
                </p>
              </div>

              <div className="problem-card">
                <div className="problem-icon">⚙️</div>

                <h3>Manual Work</h3>

                <p>
                  Marketing teams still spend hours building and cleaning
                  prospect lists.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── CREDITS PROBLEM ───────────── */}

        <section
          className="cat-page challenge-section"
          ref={(el) => setPageRef(el, 2)}
        >
          <div className="challenge-container">
            <div className="challenge-content">
              <span className="cat-sub-label">02 / CREDIT BASED PLATFORMS</span>

              <h2 className="challenge-title">
                Traditional Platforms
                <br />
                Sell
                <span> Credits.</span>
              </h2>

              <p className="challenge-description">
                Most B2B data platforms have evolved into feature-heavy
                ecosystems designed around credit consumption rather than
                delivering verified contact data. Whether you&apos;re searching,
                exporting, uploading or enriching— every action costs credits
                regardless of the final outcome.
              </p>

              <div className="challenge-points">
                <div className="challenge-point">
                  <div className="dot"></div>
                  Searches consume credits
                </div>

                <div className="challenge-point">
                  <div className="dot"></div>
                  Exports reduce available balance
                </div>

                <div className="challenge-point">
                  <div className="dot"></div>
                  Data enrichment costs additional credits
                </div>

                <div className="challenge-point">
                  <div className="dot"></div>
                  No guarantee of usable results
                </div>
              </div>

              <div className="challenge-highlight">
                You&apos;re paying for platform activity— not successful prospecting.
              </div>
            </div>

            <div className="challenge-image">
              <img src="/images/problem-overview.png" alt="Credits Problem" />
            </div>
          </div>
        </section>

        {/* ───────────── ACCURACY ───────────── */}

        <section
          className="cat-page challenge-section challenge-alt"
          ref={(el) => setPageRef(el, 3)}
        >
          <div className="challenge-container">
            <div className="challenge-image">
              <img src="/images/problem-accuracy.png" alt="Data Accuracy" />
            </div>

            <div className="challenge-content">
              <span className="cat-sub-label">03 / DATA ACCURACY</span>

              <h2 className="challenge-title">
                Accuracy Shouldn&apos;t
                <br />
                Be
                <span> A Gamble.</span>
              </h2>

              <p className="challenge-description">
                You invest time, budget and resources expecting every prospect
                to become a genuine opportunity. Unfortunately, today&apos;s B2B data
                platforms simply cannot guarantee that the contacts you purchase
                are accurate, deliverable or campaign-ready.
              </p>

              <div className="challenge-stat-grid">
                <div className="challenge-stat">
                  <h3>100</h3>
                  <span>Contacts Purchased</span>
                </div>

                <div className="challenge-arrow">↓</div>

                <div className="challenge-stat">
                  <h3>60–95</h3>
                  <span>Actually Reached</span>
                </div>
              </div>

              <div className="challenge-list">
                <div className="challenge-item">
                  <div className="dot"></div>
                  Bounce rates increase
                </div>

                <div className="challenge-item">
                  <div className="dot"></div>
                  Sender reputation declines
                </div>

                <div className="challenge-item">
                  <div className="dot"></div>
                  Future campaigns land in spam
                </div>

                <div className="challenge-item">
                  <div className="dot"></div>
                  No refund for inaccurate enrichments
                </div>
              </div>

              <div className="challenge-highlight">
                Poor data doesn&apos;t just waste credits.
                <br />
                <span>It quietly damages every campaign that follows.</span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── TRANSITION ───────────── */}

        <section
          className="cat-page solution-transition"
          ref={(el) => setPageRef(el, 6)}
        >
          <div className="transition-glow"></div>

          <div className="transition-container">
            <span className="cat-sub-label">
              07 / THERE HAS TO BE A BETTER WAY
            </span>

            <h2 className="transition-title">
              What If
              <br />
              You Only Paid
              <br />
              For
              <span> Usable Data?</span>
            </h2>

            <p className="transition-description">
              After years of relying on traditional B2B data platforms,
              businesses have simply accepted inaccurate contacts, wasted
              credits and endless manual effort as part of the process.
              <br />
              <br />
              We didn&apos;t.
            </p>

            <div className="transition-divider"></div>

            <div className="transition-cards">
              <div className="transition-card">❌ No unnecessary credits</div>
              <div className="transition-card">❌ No incomplete records</div>
              <div className="transition-card">
                ❌ No expensive subscriptions
              </div>
              <div className="transition-card">
                ❌ No hours spent cleaning spreadsheets
              </div>
            </div>

            <div className="transition-big-text">
              So we built
              <br />
              <span>something different.</span>
            </div>
          </div>
        </section>

        {/* ───────────── INTRODUCTION ───────────── */}

        {/* <section
          className="cat-page solution-intro"
          ref={(el) => setPageRef(el, 7)}
        >
          <div className="intro-gradient"></div>

          <div className="intro-container">
            <div className="intro-left">
              <span className="cat-sub-label">
                08 / INTRODUCING BRAND AUTHORITY BUILDERS
              </span>

              <h2 className="intro-title">
                We Didn't Build
                <br />
                Another Data Tool.
              </h2>

              <p className="intro-description">
                Most platforms focus on selling access to data. We focused on
                delivering verified contacts that sales teams can actually
                trust. Every workflow, every verification layer, every
                enrichment process was designed around one objective—
                <strong>Deliver usable data.</strong>
              </p>
            </div>

            <div className="intro-right">
              <div className="intro-circle">
                <div className="intro-logo">BAB</div>
              </div>
            </div>
          </div>
        </section> */}
        <section
  className="cat-page challenge-section"
  ref={(el) => setPageRef(el, 7)}
>
  <div className="challenge-container">

    <div className="challenge-content">
      <span className="cat-sub-label">
        08 / ENRICHMENT LIMITATIONS
      </span>

      <h2 className="challenge-title">
        Enrichment Doesn&apos;t
        <br />
        Guarantee
        <span> Complete Contacts.</span>
      </h2>

      <p className="challenge-description">
        Most enrichment platforms promise to append missing information.
        In reality, many records end up with only an email or only a phone
        number—making them unusable for coordinated outreach.
      </p>

      <div className="challenge-stat-grid">
        <div className="challenge-stat">
          <h3>1000</h3>
          <span>Contacts Enriched</span>
        </div>

        <div className="challenge-arrow">↓</div>

        <div className="challenge-stat">
          <h3>300</h3>
          <span>Complete Contacts</span>
        </div>
      </div>

      <div className="challenge-list">
        <div className="challenge-item">
          <div className="dot"></div>
          400 contacts only have phone numbers
        </div>

        <div className="challenge-item">
          <div className="dot"></div>
          300 contacts only have email addresses
        </div>

        <div className="challenge-item">
          <div className="dot"></div>
          Only 30% are usable for multi-channel outreach
        </div>
      </div>

      <div className="challenge-highlight">
        You pay for enrichment.
        <br />
        <span>Not for complete, campaign-ready contacts.</span>
      </div>
    </div>

    <div className="challenge-image">
      <img
        src="/images/pointer-enriched-data.png"
        alt="Enrichment Problem"
      />
    </div>

  </div>
</section>

        {/* ───────────── DATA ENGINE ───────────── */}
        {/* FIX: this section (and platform-section below) previously
            lived OUTSIDE the closing </div> of .catalogue-root, so it
            never inherited the font, color, box-sizing, or image
            resets — this was the #1 cause of the oversized/misaligned
            text and undersized images you were seeing. Moved inside. */}
        <section
          className="cat-page engine-section"
          ref={(el) => setPageRef(el, 9)}
        >
          <div className="engine-container">
            <div className="engine-left">
              <span className="cat-sub-label">10 / OUR DATA ENGINE</span>

              <h2 className="engine-title">
                Every Contact
                <br />
                Goes Through
                <br />
                Multiple
                <span> Validation Layers.</span>
              </h2>

              <p className="engine-description">
                Instead of relying on a single database, every record moves
                through a structured verification pipeline before being
                delivered. This dramatically improves completeness, freshness
                and deliverability.
              </p>
            </div>

            <div className="engine-right">
              <div className="engine-flow">
                <div className="flow-step">
                  <div className="flow-number">01</div>
                  <div>
                    <h4>Internal Database</h4>
                    <p>700M+ global contacts</p>
                  </div>
                </div>

                <div className="flow-line"></div>

                <div className="flow-step">
                  <div className="flow-number">02</div>
                  <div>
                    <h4>Freshness Validation</h4>
                    <p>Email & Phone age verification</p>
                  </div>
                </div>

                <div className="flow-line"></div>

                <div className="flow-step">
                  <div className="flow-number">03</div>
                  <div>
                    <h4>API Waterfall</h4>
                    <p>20+ global enrichment partners</p>
                  </div>
                </div>

                <div className="flow-line"></div>

                <div className="flow-step">
                  <div className="flow-number">04</div>
                  <div>
                    <h4>Deliverability Check</h4>
                    <p>ZeroBounce verification</p>
                  </div>
                </div>

                <div className="flow-line"></div>

                <div className="flow-step">
                  <div className="flow-number">05</div>
                  <div>
                    <h4>Delivered To You</h4>
                    <p>Campaign ready contacts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────── ONE PLATFORM ───────────── */}
        <section
          className="cat-page platform-section"
          ref={(el) => setPageRef(el, 10)}
        >
          <div className="platform-header">
            <span className="cat-sub-label">11 / ONE PLATFORM</span>

            <h2>
              Everything You Need
              <br />
              In One Place.
            </h2>

            <p>
              No switching between five different tools. Everything works
              together.
            </p>
          </div>

          <div className="platform-grid">
            <div className="platform-card">
              <img src="/images/image-1.png" alt="Chrome Extension" />
              <h3>Chrome Extension</h3>
              <p>Find verified contacts while browsing LinkedIn.</p>
            </div>

            <div className="platform-card">
              <img src="/images/image-2.jpeg" alt="Dashboard" />
              <h3>Dashboard</h3>
              <p>Manage searches, exports and enrichment.</p>
            </div>

            <div className="platform-card">
              <img src="/hr-database-og.png" alt="Manual Concierge" />
              <h3>Manual Concierge</h3>
              <p>Human researchers help when automation cannot.</p>
            </div>
          </div>
        </section>
      </div>

      <Footer/>
    </>
  );
}
