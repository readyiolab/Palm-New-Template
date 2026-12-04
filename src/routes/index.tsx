import type { JSX } from "react";
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Hand, Menu, X } from "lucide-react";

import { FaqSection } from "@/components/FaqSection";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { Button } from "@/components/ui/button";
import blueprintImage from "@/assets/astropalm-blueprint.webp";
import heroImage from "@/assets/astropalm-hero.webp";
import numerologyImage from "@/assets/astropalm-numerology.webp";
import palmistryImage from "@/assets/astropalm-palmistry.webp";
import vedicChartImage from "@/assets/astropalm-vedic-chart.webp";

const reportFeatures = [
  "D1 & D9 Kundli charts",
  "Mahadasha timeline",
  "Palmistry and numerology insights",
  "Answers to your 10 personal questions",
];

const mobileNavLinks = [
  { index: "01", label: "How it works", href: "#how-it-works" },
  { index: "02", label: "The sciences", href: "#sciences" },
  { index: "03", label: "Your report", href: "#report" },
  { index: "04", label: "Testimonials", href: "#testimonials" },
  { index: "05", label: "FAQ", href: "#faq" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AstroPalm | Your Vedic Destiny Blueprint" },
      {
        name: "description",
        content:
          "Discover your personal Destiny Blueprint: Vedic astrology, palmistry, and numerology woven into clear guidance for your next chapter.",
      },
      { property: "og:title", content: "AstroPalm | Your Vedic Destiny Blueprint" },
      {
        property: "og:description",
        content:
          "Vedic astrology, palmistry, and numerology—woven into one private, personal Destiny Blueprint.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index(): JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = (): void => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (mobileMenuOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const handleKeyDown = (event: KeyboardEvent): void => {
        if (event.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
    return () => {};
  }, [mobileMenuOpen]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <a className="site-brand" href="#top" onClick={closeMenu} aria-label="AstroPalm home">
            <span className="brand-symbol">
              <Hand aria-hidden="true" size={18} strokeWidth={1.5} />
            </span>
            <span className="brand-wordmark">AstroPalm</span>
          </a>

          <nav aria-label="Main navigation" className="site-navigation">
            <a className="site-nav-link" href="#how-it-works">
              How it works
            </a>
            <a className="site-nav-link" href="#sciences">
              The sciences
            </a>
            <a className="site-nav-link" href="#report">
              Your report
            </a>
            <a className="site-nav-link" href="#testimonials">
              Testimonials
            </a>
            <a className="site-nav-link" href="#faq">
              FAQ
            </a>
          </nav>

          <div className="site-header-actions">
            <Button asChild className="header-cta">
              <a href="#how-it-works">
                Get my blueprint
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </Button>
            <Button
              aria-controls="mobile-navigation-drawer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              className="mobile-menu-toggle"
              onClick={() => {
                setMobileMenuOpen((isOpen) => !isOpen);
              }}
              size="icon"
              type="button"
              variant="ghost"
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <div
        aria-hidden={!mobileMenuOpen}
        aria-label="Mobile navigation"
        aria-modal="true"
        className={`mobile-drawer${mobileMenuOpen ? " is-open" : ""}`}
        id="mobile-navigation-drawer"
        role="dialog"
      >
        <div className="mobile-drawer-backdrop" onClick={closeMenu} />
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-header">
            <a className="site-brand" href="#top" onClick={closeMenu} aria-label="AstroPalm home">
              <span className="brand-symbol">
                <Hand aria-hidden="true" size={18} strokeWidth={1.5} />
              </span>
              <span className="brand-wordmark">AstroPalm</span>
            </a>
            <button
              aria-label="Close navigation menu"
              className="mobile-drawer-close"
              onClick={closeMenu}
              type="button"
            >
              <X aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="mobile-drawer-nav">
            {mobileNavLinks.map((item) => (
              <a
                className="mobile-drawer-link"
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                <span className="mobile-drawer-link-left">
                  <span className="mobile-drawer-index">{item.index}</span>
                  <span className="mobile-drawer-label">{item.label}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="mobile-drawer-arrow" size={20} />
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <Button asChild className="mobile-drawer-cta" size="lg">
              <a href="#how-it-works" onClick={closeMenu}>
                Get my blueprint
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </Button>
            <p className="mobile-drawer-note">
              Vedic astrology · Palmistry · Numerology
            </p>
          </div>
        </div>
      </div>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero-section">
          <img
            alt="An open palm and a detailed Vedic chart arranged on a charcoal reading table"
            className="hero-photo"
            src={heroImage}
          />
          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow">A personal reading in three ancient sciences</p>
              <h1 id="hero-title">
                Your Destiny
                <br />
                <span>Blueprint.</span>
              </h1>
              <p className="hero-description">
                Vedic astrology, palmistry, and numerology—woven into one personal reading for
                clarity on career, relationships, and the path ahead.
              </p>
              <div className="hero-actions">
                <Button asChild className="button-light" size="lg">
                  <a href="#how-it-works">
                    Explore your blueprint
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                </Button>
                <a className="hero-secondary-link" href="#report">
                  See what is inside
                  <ArrowDown aria-hidden="true" size={16} />
                </a>
              </div>
              <p className="hero-private-note">Private reading <span /> Premium PDF</p>
            </div>
          </div>
          <a aria-label="Scroll to how it works" className="hero-scroll-link" href="#how-it-works">
            <ArrowDown aria-hidden="true" size={18} />
          </a>
        </section>

        <div aria-label="Reading includes Vedic astrology, palmistry, and numerology" className="science-ribbon">
          <div className="science-ribbon-inner">
            <span>Vedic astrology</span>
            <span className="ribbon-dot" />
            <span>Palmistry</span>
            <span className="ribbon-dot" />
            <span>Numerology</span>
            <span className="ribbon-dot" />
            <span>One clear blueprint</span>
          </div>
        </div>

        <section aria-labelledby="process-title" className="content-section process-section" id="how-it-works">
          <div className="section-inner">
            <div className="section-heading-row">
              <div className="section-heading-copy">
                <p className="section-kicker">How it works</p>
                <h2 className="section-title" id="process-title">
                  From your details to a clearer view ahead.
                </h2>
              </div>
              <p className="section-intro">
                Your reading brings the details of your life together into one thoughtful,
                personal guide.
              </p>
            </div>

            <ol className="steps-list">
              <li className="step-item">
                <span className="step-number">01</span>
                <div className="step-copy">
                  <h3>Birth details &amp; palms</h3>
                  <p>
                    Share your birth details for a Vedic chart, then upload clear photos of both
                    palms for a closer reading of lines, mounts, and natural traits.
                  </p>
                </div>
                <ArrowUpRight aria-hidden="true" className="step-arrow" size={20} />
              </li>
              <li className="step-item">
                <span className="step-number">02</span>
                <div className="step-copy">
                  <h3>Ask what matters to you</h3>
                  <p>
                    Bring up to ten personal questions about career, relationships, timing, or the
                    direction you are considering.
                  </p>
                </div>
                <ArrowUpRight aria-hidden="true" className="step-arrow" size={20} />
              </li>
              <li className="step-item">
                <span className="step-number">03</span>
                <div className="step-copy">
                  <h3>Receive your Blueprint</h3>
                  <p>
                    Get your combined reading as a private premium PDF, ready to revisit whenever
                    you need perspective.
                  </p>
                </div>
                <ArrowUpRight aria-hidden="true" className="step-arrow" size={20} />
              </li>
            </ol>
          </div>
        </section>

        <section aria-labelledby="sciences-title" className="content-section sciences-section" id="sciences">
          <div className="section-inner">
            <div className="section-heading-row sciences-heading-row">
              <div className="section-heading-copy">
                <p className="section-kicker">The sciences</p>
                <h2 className="section-title" id="sciences-title">
                  Three traditions. One considered reading.
                </h2>
              </div>
              <p className="section-intro">
                Each perspective adds another layer, creating a more complete map of your strengths
                and life patterns.
              </p>
            </div>

            <div className="science-card-grid">
              <article className="science-card">
                <img
                  alt="A Vedic birth chart printed in crisp black lines on white paper"
                  className="science-card-image"
                  src={vedicChartImage}
                />
                <div className="science-card-body">
                  <p className="science-card-index">01 / THE BIRTH CHART</p>
                  <h3>Vedic astrology</h3>
                  <p className="science-card-meta">Kundli · Mahadasha</p>
                  <p className="science-card-description">
                    Planetary positions and major periods that bring life’s larger phases into
                    focus.
                  </p>
                </div>
              </article>
              <article className="science-card">
                <img
                  alt="A clear palm with natural lines visible in soft monochrome light"
                  className="science-card-image"
                  src={palmistryImage}
                />
                <div className="science-card-body">
                  <p className="science-card-index">02 / THE HAND</p>
                  <h3>Palmistry</h3>
                  <p className="science-card-meta">Lines · Mounts</p>
                  <p className="science-card-description">
                    Hand shape, lines, and mounts read for natural traits, strengths, and
                    direction.
                  </p>
                </div>
              </article>
              <article className="science-card">
                <img
                  alt="A minimal numerology study page with precise geometric number motifs"
                  className="science-card-image"
                  src={numerologyImage}
                />
                <div className="science-card-body">
                  <p className="science-card-index">03 / THE NUMBERS</p>
                  <h3>Numerology</h3>
                  <p className="science-card-meta">Birth numbers · Patterns</p>
                  <p className="science-card-description">
                    Birth numbers offer another lens on personality, fortune, and recurring life
                    patterns.
                  </p>
                </div>
              </article>
            </div>

            <div className="combined-reading">
              <span className="combined-mark"><Hand aria-hidden="true" size={19} /></span>
              <div>
                <p className="combined-label">The combined reading</p>
                <h3>More than three separate readings.</h3>
              </div>
              <p>
                One unified Destiny Blueprint that connects the insights into a personal roadmap.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="report-title" className="content-section report-section" id="report">
          <div className="section-inner report-layout">
            <figure className="report-visual">
              <img
                alt="A sample Destiny Blueprint report with a Vedic chart, palm-line study, and timeline"
                className="report-image"
                src={blueprintImage}
              />
              <figcaption>DESTINY BLUEPRINT · SAMPLE PAGES</figcaption>
            </figure>
            <div className="report-copy">
              <p className="section-kicker">Inside your report</p>
              <h2 className="section-title" id="report-title">
                A guide to return to.
              </h2>
              <p className="report-description">
                Charts, timelines, life insights, and answers written around the questions that
                matter to you.
              </p>
              <ul className="report-feature-list">
                {reportFeatures.map((feature) => (
                  <li key={feature}>
                    <Check aria-hidden="true" size={17} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a className="text-link" href="#faq">
                Explore the questions people ask
                <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="palm-title" className="content-section palm-section" id="palm-reading">
          <div className="section-inner palm-layout">
            <div className="palm-copy">
              <p className="section-kicker">Palm reading</p>
              <h2 className="section-title" id="palm-title">
                Your hands are part of the story.
              </h2>
              <p>
                Upload clear photos of both palms for a considered reading of your lines, mounts,
                and natural traits—woven into the wider picture of your Blueprint.
              </p>
              <div className="palm-caption-row">
                <span>LEFT PALM</span>
                <span>RIGHT PALM</span>
              </div>
            </div>
            <figure className="palm-image-frame">
              <img
                alt="Open palm with clear natural lines, prepared for a palmistry reading"
                className="palm-image"
                src={palmistryImage}
              />
              <figcaption>Lines · mounts · hand shape</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="timeline-title" className="content-section timeline-section" id="sample-insight">
          <div className="section-inner timeline-layout">
            <div className="timeline-copy">
              <p className="section-kicker">A sample insight</p>
              <h2 className="section-title" id="timeline-title">
                See your life in seasons, not snapshots.
              </h2>
              <p>
                A clear view of major planetary periods can help place long-term themes and key
                windows in context.
              </p>
            </div>
            <div className="timeline-panel">
              <div className="timeline-panel-heading">
                <span>MAHADASHA</span>
                <span>SATURN</span>
              </div>
              <div className="timeline-years">
                <span>2028</span>
                <div className="timeline-track"><span /></div>
                <span>2047</span>
              </div>
              <p className="timeline-period">
                <strong>19 years</strong> of growth, responsibility, and long-term stability.
              </p>
              <div className="timeline-detail-grid">
                <div>
                  <span>KEY CAREER WINDOWS</span>
                  <strong>2026–2028 · 2031–2034</strong>
                </div>
                <div>
                  <span>MAJOR LIFE THEMES</span>
                  <strong>Career · stability · balance</strong>
                </div>
              </div>
              <p className="timeline-disclaimer">Illustrative example from a sample report.</p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="testimonials-title"
          className="content-section testimonials-section"
          id="testimonials"
        >
          <div className="section-inner">
            <div className="section-heading-row">
              <div className="section-heading-copy">
                <p className="section-kicker">Words from readers</p>
                <h2 className="section-title" id="testimonials-title">
                  What people value most.
                </h2>
              </div>
              <p className="section-intro">
                Personal reflections on finding clarity around timing, direction, and the choices
                that matter.
              </p>
            </div>
            <TestimonialCarousel />
          </div>
        </section>

        <FaqSection />

        <section aria-labelledby="closing-title" className="closing-section" id="begin-reading">
          <div aria-hidden="true" className="closing-backdrop">
            <div className="closing-atmosphere" />
            <svg
              className="closing-horizon"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 1440 320"
            >
              <path
                d="M0 198C210 154 395 168 615 196C840 225 1090 132 1440 162V320H0V198Z"
                fill="currentColor"
                fillOpacity="0.06"
              />
              <path
                d="M0 232C280 202 520 242 790 218C1045 195 1235 154 1440 190V320H0V232Z"
                fill="currentColor"
                fillOpacity="0.09"
              />
              <path
                d="M0 264C340 238 690 278 1030 246C1215 229 1335 215 1440 226V320H0V264Z"
                fill="var(--background)"
              />
            </svg>
            <div className="closing-bottom-fade" />
          </div>

          <div className="closing-content">
            <h2 id="closing-title">
              Bring clarity, alignment, and
              <br />
              direction to your life path
            </h2>
            <div className="closing-cta-wrap">
              <Button asChild className="closing-cta-button" size="lg">
                <a href="#how-it-works">Begin your Blueprint</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-brand-column">
            <a className="site-brand footer-brand" href="#top" aria-label="AstroPalm home">
              <span className="brand-symbol">
                <Hand aria-hidden="true" size={17} strokeWidth={1.5} />
              </span>
              <span className="brand-wordmark">AstroPalm</span>
            </a>
            <p className="footer-tagline">
              Vedic astrology, palmistry, and numerology from one clear personal blueprint.
            </p>
            <small className="footer-copyright">© 2026 AstroPalm. All rights reserved.</small>
          </div>

          <div className="footer-links-grid">
            <div className="footer-link-column">
              <h3>Blueprint</h3>
              <a href="#how-it-works">How it works</a>
              <a href="#sciences">The sciences</a>
              <a href="#report">Inside your report</a>
              <a href="#sample-insight">Sample timeline</a>
            </div>
            <div className="footer-link-column">
              <h3>Reading</h3>
              <a href="#palm-reading">Palm reading</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className="footer-link-column">
              <h3>Navigate</h3>
              <a href="#begin-reading">Begin reading</a>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
