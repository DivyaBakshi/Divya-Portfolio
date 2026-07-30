"use client";

import { useState, useEffect } from "react";

interface BrandSection {
  brandName: string;
  challenge: string;
  approach: string;
  execution: string;
  outcome: string;
  tags: {
    challenge: string;
    approach: string;
    execution: string;
    outcome: string;
  };
}

// Campaign Stories interface
interface CaseStudy {
  id: string;
  company: string;
  title: string;
  desc: string;
  accentClass: string;
  metrics: { val: string; lbl: string }[];
  details: {
    challenge: string;
    approach: string;
    execution: string;
    outcome: string;
    tags?: {
      challenge: string;
      approach: string;
      execution: string;
      outcome: string;
    };
  };
  brandSections?: BrandSection[];
}

// Brand Audit interface
interface AuditInfo {
  issue: string;
  gap: string;
  oppo: string;
  reco: string;
}

export default function Home() {
  // Loading & Fade Out States
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  // Mouse Coordinates for Cursor
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Scroll State for Nav scrolled class
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpportunityOpen, setIsOpportunityOpen] = useState(false);

  // Modal active case study
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [hoverBrandIndex, setHoverBrandIndex] = useState<Record<string, number>>({});
  const [modalBrandTab, setModalBrandTab] = useState<"all" | number>("all");

  // Active diagnostic audit target
  const [activeAuditBrand, setActiveAuditBrand] = useState<"godrej" | "gaana" | "mahindra">("godrej");

  // Auto-scroll handler for campaign preview boxes on hover (for Gamma Gaana & Gozoop/Club Mahindra)
  const handleItemMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 4) return;

    if ((el as any)._animId) cancelAnimationFrame((el as any)._animId);
    if ((el as any)._delayTimer) clearTimeout((el as any)._delayTimer);

    (el as any)._delayTimer = setTimeout(() => {
      const startScroll = el.scrollTop;
      const distance = maxScroll - startScroll;
      if (distance <= 0) return;

      const duration = Math.max(1600, (distance / 25) * 1000);
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        el.scrollTop = startScroll + distance * progress;

        if (progress < 1) {
          (el as any)._animId = requestAnimationFrame(step);
        } else {
          (el as any)._animId = null;
        }
      };

      (el as any)._animId = requestAnimationFrame(step);
    }, 200);
  };

  const handleItemMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if ((el as any)._delayTimer) clearTimeout((el as any)._delayTimer);
    if ((el as any)._animId) cancelAnimationFrame((el as any)._animId);

    if (el.scrollTop <= 0) return;

    const startScroll = el.scrollTop;
    const duration = Math.min(500, Math.max(250, (startScroll / 60) * 1000));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 2);
      el.scrollTop = startScroll * (1 - easeOut);

      if (progress < 1) {
        (el as any)._animId = requestAnimationFrame(step);
      } else {
        (el as any)._animId = null;
      }
    };

    (el as any)._animId = requestAnimationFrame(step);
  };

  // Campaigns Data
  const campaigns: CaseStudy[] = [
    {
      id: "godrej",
      company: "Madison World × Godrej Properties × Blue Star",
      title: "Multi-Market Brand Communication & Digital Strategy",
      desc: "Managed brand-led digital initiatives across multiple markets, aligning audience insights with creative direction for Godrej Properties and Blue Star.",
      accentClass: "campaign-card-1",
      metrics: [
        { val: "2", lbl: "Iconic Brands" },
        { val: "5+", lbl: "Markets" },
        { val: "42%", lbl: "Engagement Lift" }
      ],
      details: {
        challenge: "Managing high-end digital initiatives for Godrej Properties across diverse regional markets while keeping the overall luxury brand communication coherent and consistent.",
        approach: "Developing a modular campaign planning template that standardized brand storytelling guidelines while allowing local agency setups to customize content for regional relevance.",
        execution: "Orchestrated cross-functional digital execution. Collaborated with client heads to scale influencer marketing programs, aligning partner content directly with Godrej's premium design philosophy.",
        outcome: "Achieved seamless multi-market integration. Improved turn-around times for local digital assets while raising engagement metrics across Godrej Properties digital campaigns.",
        tags: {
          challenge: "🏛️ Luxury Brand Coherence",
          approach: "📐 Modular Storytelling Template",
          execution: "✨ Influencer & Partner Scale",
          outcome: "📈 Multi-Market Lift"
        }
      },
      brandSections: [
        {
          brandName: "Godrej Properties",
          challenge: "Managing high-end digital initiatives for Godrej Properties across diverse regional markets while keeping the overall luxury brand communication coherent and consistent.",
          approach: "Developing a modular campaign planning template that standardized brand storytelling guidelines while allowing local agency setups to customize content for regional relevance.",
          execution: "Orchestrated cross-functional digital execution. Collaborated with client heads to scale influencer marketing programs, aligning partner content directly with Godrej's premium design philosophy.",
          outcome: "Achieved seamless multi-market integration. Improved turn-around times for local digital assets while raising engagement metrics across Godrej Properties digital campaigns.",
          tags: {
            challenge: "🏛️ Luxury Brand Alignment",
            approach: "📐 Modular Strategy Template",
            execution: "✨ Influencer & Partner Scale",
            outcome: "📈 Multi-Market Lift"
          }
        },
        {
          brandName: "Blue Star",
          challenge: "Translating Blue Star's brand and business objectives into a coherent channel strategy balancing budget allocation, audience targeting, and consistent presence across a fast-fragmenting mix of digital and connected platforms.",
          approach: "Built a channel strategy framework that tied media spend and audience segments directly to business goals, prioritizing platforms based on relevance and reach rather than legacy habit.",
          execution: "Managed external agency and vendor partnerships end-to-end from planning through delivery coordinating brand placements while actively scouting and onboarding emerging platforms to expand Blue Star's presence ahead of competitors.",
          outcome: "Strengthened cross-platform brand consistency and expanded Blue Star's footprint into new digital touch points, with more disciplined budget-to-audience alignment across campaigns.",
          tags: {
            challenge: "⚖️ Channel & Budget Strategy",
            approach: "🎯 Goal-Oriented Media Framework",
            execution: "🚀 Vendor & Platform Onboarding",
            outcome: "🌐 Expanded Digital Footprint"
          }
        }
      ]
    },
    {
      id: "gaana",
      company: "Gamma Gaana",
      title: "Social Media Management & Content Planning",
      desc: "Crafted trend-driven social media strategies and engaging content to strengthen brand presence, maximize audience engagement, and drive music streaming growth.",
      accentClass: "campaign-card-2",
      metrics: [
        { val: "+28%", lbl: "Engagement YoY" },
        { val: "Daily", lbl: "Trend Jumps" },
        { val: "3×", lbl: "Organic Shares" }
      ],
      details: {
        challenge: "Staying top-of-mind in the hyper-competitive audio streaming space. The platform needed to transition from passive sharing to active cultural participation.",
        approach: "Implemented a trend-monitoring sprint structure. Monitored daily music and pop-culture moments and structured immediate, context-aware content hooks.",
        execution: "Created interactive social formats. Designed content puzzles, trend-jacking memes, and audience playlists that encouraged user-generated content and music sharing.",
        outcome: "Driven significant virality and engagement metrics. Boosted comment sentiment positivity and strengthened Gaana's reputation as a brand culturally attuned to listeners.",
        tags: {
          challenge: "🎵 Audience Retention",
          approach: "⚡ Trend Sprint Framework",
          execution: "🧩 Interactive Social Content",
          outcome: "🔥 YoY Engagement Surge"
        }
      }
    },
    {
      id: "mahindra",
      company: "Gozoop × Club Mahindra",
      title: "Brand Reputation & Influencer Coordination",
      desc: "Drafted unified brand communication guides and coordinated strategic influencer collaborations to align public sentiment and protect digital presence.",
      accentClass: "campaign-card-3",
      metrics: [
        { val: "35%", lbl: "Sentiment Lift" },
        { val: "48h", lbl: "Response SLA" },
        { val: "98%", lbl: "Retention" }
      ],
      details: {
        challenge: "Managing complex brand communication and online reputation for a leading vacation ownership brand, where customer feedback requires delicate, structured responses.",
        approach: "Drafted and standardized digital communication playbooks. Designed clear escalation pathways, empathetic response templates, and influencer collaboration guidelines.",
        execution: "Coordinated influencer partnerships and customer feedback integrations. Ensured influencer reviews focused on authentic family travel narratives rather than generic travel posts.",
        outcome: "Substantially decreased critical sentiment spikes. Formed high-performing, authentic partner portfolios that raised positive brand sentiment scores across key networks.",
        tags: {
          challenge: "🛡️ Reputation & Trust",
          approach: "📘 Empathetic Playbook",
          execution: "🤝 Influencer Collaboration",
          outcome: "🌟 +35% Sentiment Lift"
        }
      }
    }
  ];

  // Brand Audit Gaps Data
  const auditGaps: Record<"godrej" | "gaana" | "mahindra", AuditInfo> = {
    godrej: {
      issue: "User dropoff occurs in the first 3 seconds due to lack of immediate, native regional storytelling hooks.",
      gap: "Brand content is lecturing the customer rather than inviting active regional representation or family travel alignments.",
      oppo: "Implement modular, asset-flexible communication structures to double local agency turnout velocity.",
      reco: "Deploy modular digital communication guidebooks to standardize tone while enabling regional variations."
    },
    gaana: {
      issue: "High initial click counts but declining daily active interactions and song shares.",
      gap: "Lack of context-aware trend jumps that align the streaming library with live pop-culture moments.",
      oppo: "Run weekly trend-monitoring content sprints to double comment sections and playlist triggers.",
      reco: "Implement trend-native interactive formats (contests, Twitter playlist challenges, and audio memes)."
    },
    mahindra: {
      issue: "Negative feedback spikes on public travel forums impacting trust scores during peak vacation seasons.",
      gap: "Delayed or highly defensive replies that lack uniform brand tone and customer empathy.",
      oppo: "Establish early-detection warning triggers and pre-vetted customer-first reply playbooks.",
      reco: "Deploy empathetic feedback response pathways and vet influencer content for authentic travel diaries."
    }
  };

  // Preloader Timer Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      const hideTimer = setTimeout(() => setLoading(false), 800);
      return () => clearTimeout(hideTimer);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Mouse Movement & Hover Tracking Effect
  useEffect(() => {
    if (loading) return;

    const onMouseMove = (e: MouseEvent) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest(".campaign-card") ||
        target.closest(".think-step") ||
        target.closest(".audit-item") ||
        target.closest(".contact-link") ||
        target.closest(".hamburger") ||
        target.closest(".desk-item") ||
        target.closest(".inf-chip") ||
        target.closest(".cal-day")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, [loading]);

  // Navbar Scroll Handler Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer Scroll Reveal Effect
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal, .timeline-item").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {/* TEXTURE OVERLAY */}
      <div className="texture-overlay"></div>

      {/* CURSOR ELEMENTS */}
      {!loading && (
        <>
          <div
            className="cursor"
            id="cursor"
            style={{
              left: `${coords.x}px`,
              top: `${coords.y}px`,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1.5 : 1})`,
              backgroundColor: isHovered ? "var(--gold)" : "var(--burgundy)"
            }}
          ></div>
          <div
            className="cursor-follower"
            id="cursorFollower"
            style={{
              left: `${coords.x}px`,
              top: `${coords.y}px`,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1.2 : 1})`,
              borderColor: isHovered ? "var(--burgundy)" : "var(--gold)"
            }}
          ></div>
        </>
      )}

      {/* LOADING SCREEN */}
      {loading && (
        <div className={`loader ${fadeOut ? "hidden" : ""}`} id="loader">
          <div className="loader-name">Divya Bakshi</div>
          <div className="loader-line"></div>
          <div className="loader-sub">Brand & Content Strategist</div>
        </div>
      )}

      {/* NAV */}
      <nav id="navbar" className={isScrolled ? "scrolled" : ""}>
        <a href="#" className="nav-logo" aria-label="Divya Bakshi home">
          <span className="nav-logo-monogram">DB</span>
          <span className="nav-logo-wordmark">Divya Bakshi</span>
          <span className="nav-logo-caret" aria-hidden="true"></span>
        </a>

        {/* Mobile top header green status badge */}
        <button
          type="button"
          className="opportunity-status top-mobile-opportunity-status"
          onClick={() => setIsOpportunityOpen(true)}
          aria-label="Open to full-time roles"
        >
          <span className="opportunity-status-dot" aria-hidden="true"></span>
          <span className="top-mobile-status-text">Open to roles</span>
        </button>

        <ul className="nav-links">
          <li><a href="#think">Approach</a></li>
          <li><a href="#campaigns">Work</a></li>
          <li><a href="#desk">Desk</a></li>
          <li><a href="#timeline">Journey</a></li>
          <li>
            <button type="button" className="opportunity-status" onClick={() => setIsOpportunityOpen(true)}>
              <span className="opportunity-status-dot" aria-hidden="true"></span>
              Open to full-time roles
            </button>
          </li>
          <li><a href="#contact" className="nav-cta">Let's Connect</a></li>
        </ul>
        <div className={`hamburger ${mobileMenuOpen ? "active" : ""}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <span></span><span></span><span></span>
        </div>

        {/* Mobile menu container */}
        {mobileMenuOpen && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              backgroundColor: "var(--ivory)",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              borderBottom: "1px solid var(--blush)",
              zIndex: 999
            }}
          >
            <a href="#think" style={{ textDecoration: "none", color: "var(--charcoal)", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Approach</a>
            <a href="#campaigns" style={{ textDecoration: "none", color: "var(--charcoal)", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Work</a>
            <a href="#desk" style={{ textDecoration: "none", color: "var(--charcoal)", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Desk</a>
            <a href="#timeline" style={{ textDecoration: "none", color: "var(--charcoal)", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }} onClick={() => setMobileMenuOpen(false)}>Journey</a>
            <a href="#contact" style={{ textDecoration: "none", color: "var(--burgundy)", fontSize: "0.85rem", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700 }} onClick={() => setMobileMenuOpen(false)}>Let's Connect</a>
          </div>
        )}
      </nav>

      {isOpportunityOpen && (
        <div className="opportunity-overlay" role="presentation" onClick={() => setIsOpportunityOpen(false)}>
          <section className="opportunity-modal" role="dialog" aria-modal="true" aria-labelledby="opportunity-title" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="opportunity-close" aria-label="Close opportunities dialog" onClick={() => setIsOpportunityOpen(false)}>×</button>
            <div className="opportunity-mark"><span aria-hidden="true"></span>Open to opportunities</div>
            <h2 id="opportunity-title">Let&apos;s build meaningful work together.</h2>
            <p>I am available for full-time brand, content, social media, and digital strategy roles where thoughtful ideas can create real momentum.</p>
            <div className="opportunity-actions">
              <a className="opportunity-action primary" href="mailto:bakshidivya01@gmail.com"><span>01</span> Start a conversation</a>
              <a className="opportunity-action" href="/Divya_Resume.pdf" target="_blank" rel="noopener noreferrer"><span>02</span> View my resume</a>
            </div>
          </section>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero" id="hero">
        <div className="hero-bg-shape"></div>
        <div className="hero-bg-shape2"></div>
        <div className="hero-container">
          <div className="hero-header-group">
            <p className="hero-eyebrow">Brand & Content Strategist</p>
            <h1 className="hero-headline">
              Building brands<br />
              people <em>feel,</em><br />
              remember &amp; engage with.
            </h1>
          </div>

          <div className="hero-content-group">
            <div className="hero-tags">
              <span className="hero-tag">Brand Communication</span>
              <span className="hero-tag">Social Media</span>
              <span className="hero-tag">Content Strategy</span>
              <span className="hero-tag">Digital Campaigns</span>
              <span className="hero-tag">Audience Insights</span>
            </div>
            <p className="hero-para">Creative and strategic marketing professional blending storytelling, audience insight, and digital thinking to build meaningful brand experiences that resonate and last.</p>
            <div className="hero-ctas">
              <a href="#campaigns" className="btn-primary">View Campaign Stories</a>
              <a href="#contact" className="btn-outline">Let's Connect</a>
            </div>
          </div>

          <div className="hero-collage-group">
            <div className="collage">
              {/* Portrait placeholder with the image saved in public/divya_portrait.jpg */}
              <div className="collage-portrait">
                <div
                  className="collage-portrait-inner"
                  style={{
                    backgroundImage: "url('/divya_portrait.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                  }}
                >
                </div>
              </div>

              {/* Portrait label is placed here so it renders on top of the social card */}
              <button className="portrait-label" type="button" aria-label="Brand Strategist — Divya Bakshi">
                <span className="portrait-label-role" aria-hidden="true">Brand Strategist</span>
                <span className="portrait-label-name" aria-hidden="true">Divya Bakshi</span>
              </button>

              {/* Analytics card */}
              <div className="collage-card card-analytics">
                <div className="card-label">Engagement Rate</div>
                <div className="card-value">4.8%</div>
                <div className="card-change">↑ 32% above benchmark</div>
                <div className="mini-bar-chart">
                  <div className="mini-bar" style={{ height: "40%" }}></div>
                  <div className="mini-bar" style={{ height: "55%" }}></div>
                  <div className="mini-bar active" style={{ height: "70%" }}></div>
                  <div className="mini-bar active" style={{ height: "85%" }}></div>
                  <div className="mini-bar active" style={{ height: "100%" }}></div>
                  <div className="mini-bar" style={{ height: "60%" }}></div>
                  <div className="mini-bar active" style={{ height: "90%" }}></div>
                </div>
              </div>

              {/* Strategy note */}
              <div className="collage-card card-strategy">
                <div className="sticky-label">Strategy Note</div>
                <div className="sticky-text">"Audience first. Always ask <em>why</em> before <em>what.</em>"</div>
              </div>

              {/* Social metrics */}
              <div className="collage-card card-social">
                <div className="social-handle">@brand_thinking</div>
                <div className="social-metric">
                  <div className="social-metric-item">
                    <span className="social-metric-val">12K</span>
                    <span className="social-metric-lbl">Reach</span>
                  </div>
                  <div className="social-metric-item">
                    <span className="social-metric-val">98%</span>
                    <span className="social-metric-lbl">Retention</span>
                  </div>
                  <div className="social-metric-item">
                    <span className="social-metric-val">3×</span>
                    <span className="social-metric-lbl">Shares</span>
                  </div>
                </div>
              </div>

              {/* Insight note */}
              <div className="collage-card card-note">
                <div className="note-tag">Consumer Insight</div>
                <p>Gen Z scrolls for identity, not just content.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE SECTION */}
      <div className="marquee-section">
        <div className="marquee-track" id="marqueeTrack">
          <span className="marquee-item">Brand Communication <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Content Strategy <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Audience Research <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Campaign Planning <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Influencer Collaborations <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Digital Strategy <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Brand Storytelling <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Social Media Planning <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Brand Reputation <span className="marquee-dot">✦</span></span>
          {/* Duplicate loop */}
          <span className="marquee-item">Brand Communication <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Content Strategy <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Audience Research <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Campaign Planning <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Influencer Collaborations <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Digital Strategy <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Brand Storytelling <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Social Media Planning <span className="marquee-dot">✦</span></span>
          <span className="marquee-item">Brand Reputation <span className="marquee-dot">✦</span></span>
        </div>
      </div>

      {/* CAMPAIGN STORIES (Works) */}
      <section className="campaigns-section" id="campaigns">
        <div className="container-custom">
          <div className="reveal">
            <p className="section-eyebrow">Campaign Stories</p>
            <h2 className="section-title">Work That<br /><em>Moved</em> Brands Forward</h2>
            <p className="section-subtitle">Where every challenge becomes an opportunity to think, create, and deliver impact.</p>
          </div>

          <div className="campaigns-grid">
            {campaigns.map((camp, idx) => (
              <div
                key={camp.id}
                className={`campaign-card ${camp.accentClass} reveal reveal-delay-${idx + 1} ${idx === 0 ? "featured" : ""}`}
                onClick={() => setActiveCase(camp)}
              >
                <div className="campaign-bg"></div>
                {/* Editorial watermark text in the background */}
                {/* Editorial watermark text in the background */}
                <div className={`campaign-watermark ${idx === 0 ? "featured-watermark" : ""}`}>
                  {camp.id === "godrej" ? "Markets" : camp.id === "gaana" ? "Trends" : "Trust"}
                </div>
                <div className="campaign-expand">↗</div>
                <div className="campaign-inner campaign-card-face campaign-card-front">
                  {camp.id === "godrej" && (
                    <div className="campaign-graphic-container">
                      <svg viewBox="0 0 280 240" style={{ width: "100%", height: "100%" }}>
                        {/* Dotted lines connecting STRATEGY HUB to nodes */}
                        <line x1="140" y1="120" x2="45" y2="40" className="hub-line-anim" />
                        <line x1="140" y1="120" x2="230" y2="50" className="hub-line-anim" />
                        <line x1="140" y1="120" x2="35" y2="115" className="hub-line-anim" />
                        <line x1="140" y1="120" x2="120" y2="195" className="hub-line-anim" />
                        <line x1="140" y1="120" x2="235" y2="175" className="hub-line-anim" />

                        {/* STRATEGY HUB in the center */}
                        <circle cx="140" cy="120" r="10" className="hub-pulse-anim" fill="none" stroke="var(--gold)" strokeWidth="1" />
                        <circle cx="140" cy="120" r="4" fill="var(--gold)" />
                        <text x="140" y="142" fontSize="7" fontWeight="700" letterSpacing="0.1em" fill="var(--gold)" textAnchor="middle" fontFamily="var(--font-sans), sans-serif">STRATEGY HUB</text>

                        {/* Mumbai */}
                        <g>
                          <rect x="18" y="30" width="54" height="20" rx="10" ry="10" fill="rgba(44, 24, 16, 0.85)" stroke="rgba(200, 169, 126, 0.4)" strokeWidth="1" />
                          <text x="45" y="40" fontSize="8" fill="#F8F3EE" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans), sans-serif" letterSpacing="0.05em">Mumbai</text>
                        </g>

                        {/* Kolkata */}
                        <g>
                          <rect x="203" y="40" width="54" height="20" rx="10" ry="10" fill="rgba(44, 24, 16, 0.85)" stroke="rgba(200, 169, 126, 0.4)" strokeWidth="1" />
                          <text x="230" y="50" fontSize="8" fill="#F8F3EE" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans), sans-serif" letterSpacing="0.05em">Kolkata</text>
                        </g>

                        {/* Pune */}
                        <g>
                          <rect x="13" y="105" width="44" height="20" rx="10" ry="10" fill="rgba(44, 24, 16, 0.85)" stroke="rgba(200, 169, 126, 0.4)" strokeWidth="1" />
                          <text x="35" y="115" fontSize="8" fill="#F8F3EE" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans), sans-serif" letterSpacing="0.05em">Pune</text>
                        </g>

                        {/* Bengaluru */}
                        <g>
                          <rect x="88" y="185" width="64" height="20" rx="10" ry="10" fill="rgba(44, 24, 16, 0.85)" stroke="rgba(200, 169, 126, 0.4)" strokeWidth="1" />
                          <text x="120" y="195" fontSize="8" fill="#F8F3EE" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans), sans-serif" letterSpacing="0.05em">Bengaluru</text>
                        </g>

                        {/* NCR */}
                        <g>
                          <rect x="213" y="165" width="44" height="20" rx="10" ry="10" fill="rgba(44, 24, 16, 0.85)" stroke="rgba(200, 169, 126, 0.4)" strokeWidth="1" />
                          <text x="235" y="175" fontSize="8" fill="#F8F3EE" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans), sans-serif" letterSpacing="0.05em">NCR</text>
                        </g>
                      </svg>
                    </div>
                  )}
                  <span className="campaign-badge" style={{ marginBottom: "auto" }}>{idx === 0 ? "Featured Work" : "Brand Campaign"}</span>
                  <div className="campaign-company">{camp.company}</div>
                  <h3 className="campaign-title">{camp.title}</h3>
                  <p className="campaign-desc">{camp.desc}</p>
                  <div className="campaign-metrics">
                    {camp.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="campaign-metric">
                        <span className="metric-val">{metric.val}</span>
                        <span className="metric-lbl">{metric.lbl}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="campaign-detail-preview" aria-hidden="true">
                  <div className="campaign-preview-head">
                    <span>Campaign snapshot</span>
                    {camp.brandSections ? (
                      <div className="preview-brand-tabs">
                        {camp.brandSections.map((b, bIdx) => (
                          <button
                            key={bIdx}
                            className={`preview-tab-btn ${(hoverBrandIndex[camp.id] ?? 0) === bIdx ? "active" : ""}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setHoverBrandIndex(prev => ({ ...prev, [camp.id]: bIdx }));
                            }}
                            onMouseEnter={() => {
                              setHoverBrandIndex(prev => ({ ...prev, [camp.id]: bIdx }));
                            }}
                          >
                            {b.brandName}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <strong>Hover preview</strong>
                    )}
                  </div>
                  {camp.brandSections ? (() => {
                    const currentSection = camp.brandSections[hoverBrandIndex[camp.id] ?? 0];
                    return (
                      <div className="campaign-preview-grid">
                        <div
                          className="campaign-preview-item"
                          onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                          onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                        >
                          <span>Challenge</span>
                          <p>{currentSection.challenge}</p>
                        </div>
                        <div
                          className="campaign-preview-item"
                          onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                          onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                        >
                          <span>Approach</span>
                          <p>{currentSection.approach}</p>
                        </div>
                        <div
                          className="campaign-preview-item"
                          onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                          onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                        >
                          <span>Execution</span>
                          <p>{currentSection.execution}</p>
                        </div>
                        <div
                          className="campaign-preview-item"
                          onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                          onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                        >
                          <span>Outcome</span>
                          <p>{currentSection.outcome}</p>
                        </div>
                      </div>
                    );
                  })() : (
                    <div className="campaign-preview-grid">
                      <div
                        className="campaign-preview-item"
                        onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                        onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                      >
                        <span>Challenge</span>
                        <p>{camp.details.challenge}</p>
                      </div>
                      <div
                        className="campaign-preview-item"
                        onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                        onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                      >
                        <span>Approach</span>
                        <p>{camp.details.approach}</p>
                      </div>
                      <div
                        className="campaign-preview-item"
                        onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                        onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                      >
                        <span>Execution</span>
                        <p>{camp.details.execution}</p>
                      </div>
                      <div
                        className="campaign-preview-item"
                        onMouseEnter={camp.id !== "godrej" ? handleItemMouseEnter : undefined}
                        onMouseLeave={camp.id !== "godrej" ? handleItemMouseLeave : undefined}
                      >
                        <span>Outcome</span>
                        <p>{camp.details.outcome}</p>
                      </div>
                    </div>
                  )}
                  <div className="campaign-preview-foot">Click for the full case study <span>↗</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY DETAIL MODAL OVERLAY */}
      {activeCase && (
        <div className="case-study-overlay active" onClick={() => setActiveCase(null)}>
          <div className="case-study-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActiveCase(null)}>&times;</button>
            <div
              className="modal-header"
              style={{
                background: activeCase.id === "godrej"
                  ? "linear-gradient(135deg, #2C1810 0%, var(--burgundy) 50%, #8B3A4A 100%)"
                  : activeCase.id === "gaana"
                    ? "linear-gradient(135deg, var(--espresso) 0%, #5C4035 100%)"
                    : "linear-gradient(135deg, #1A2A3A 0%, #2E4A5A 100%)"
              }}
            >
              <span className="campaign-badge" style={{ border: "1px solid rgba(248,243,238,0.5)", color: "var(--ivory)" }}>Campaign Detail</span>
              <div className="campaign-company" style={{ color: "rgba(248,243,238,0.7)", marginTop: "12px" }}>{activeCase.company}</div>
              <h3 className="campaign-title" style={{ fontSize: "2rem", marginTop: "8px" }}>{activeCase.title}</h3>
            </div>
            <div className="modal-body">
              {activeCase.brandSections ? (
                <>
                  <div className="modal-brand-switcher">
                    <button
                      className={`modal-brand-tab ${modalBrandTab === "all" ? "active" : ""}`}
                      onClick={() => setModalBrandTab("all")}
                    >
                      Show Both Sections
                    </button>
                    {activeCase.brandSections.map((b, bIdx) => (
                      <button
                        key={bIdx}
                        className={`modal-brand-tab ${modalBrandTab === bIdx ? "active" : ""}`}
                        onClick={() => setModalBrandTab(bIdx)}
                      >
                        Part {bIdx + 1}: {b.brandName}
                      </button>
                    ))}
                  </div>

                  {activeCase.brandSections.map((sec, secIdx) => {
                    if (modalBrandTab !== "all" && modalBrandTab !== secIdx) return null;
                    return (
                      <div key={secIdx}>
                        <div className="case-section-header">
                          <span className="case-section-tag">Part 0{secIdx + 1}</span>
                          <h4 className="case-section-title">{sec.brandName}</h4>
                        </div>
                        <div className="case-grid">
                          <div className="case-block">
                            <h4>The Challenge</h4>
                            <p>{sec.challenge}</p>
                          </div>
                          <div className="case-block">
                            <h4>The Approach</h4>
                            <p>{sec.approach}</p>
                          </div>
                          <div className="case-block">
                            <h4>The Execution</h4>
                            <p>{sec.execution}</p>
                          </div>
                          <div className="case-block">
                            <h4>The Outcome</h4>
                            <p>{sec.outcome}</p>
                          </div>
                        </div>
                        {secIdx < activeCase.brandSections!.length - 1 && modalBrandTab === "all" && (
                          <div className="case-divider"></div>
                        )}
                      </div>
                    );
                  })}
                </>
              ) : (
                <div className="case-grid">
                  <div className="case-block">
                    <h4>The Challenge</h4>
                    <p>{activeCase.details.challenge}</p>
                  </div>
                  <div className="case-block">
                    <h4>The Approach</h4>
                    <p>{activeCase.details.approach}</p>
                  </div>
                  <div className="case-block">
                    <h4>The Execution</h4>
                    <p>{activeCase.details.execution}</p>
                  </div>
                  <div className="case-block">
                    <h4>The Outcome</h4>
                    <p>{activeCase.details.outcome}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* HOW I THINK (Methodology) */}
      <section className="think-section" id="think">
        <div className="container-custom">
          <div className="think-header reveal">
            <p className="section-eyebrow">My Methodology</p>
            <h2 className="section-title">How I Think Like<br />a <em>Brand Strategist</em></h2>
            <p className="section-subtitle">Strategy without creativity is a blueprint. Creativity without strategy is art.<br />I bridge both starting with the audience and ending with impact.</p>
          </div>

          <div className="think-flow">
            <div className="think-step reveal reveal-delay-1">
              <div className="step-num">01</div><div className="step-icon">🔍</div><div className="step-title">Audience Insight</div>
              <div className="step-desc">Understanding who they are, what they scroll past, what makes them stop, and what drives the follow.</div>
            </div>
            <div className="think-connector">→</div>
            <div className="think-step reveal reveal-delay-2">
              <div className="step-num">02</div><div className="step-icon">🧭</div><div className="step-title">Strategy Direction</div>
              <div className="step-desc">Defining the brand's role in the cultural conversation and charting a path with clear positioning.</div>
            </div>
            <div className="think-connector">→</div>
            <div className="think-step reveal reveal-delay-3">
              <div className="step-num">03</div><div className="step-icon">✍️</div><div className="step-title">Creative Storytelling</div>
              <div className="step-desc">Translating strategy into narratives that evoke emotion, drive identity, and invite engagement.</div>
            </div>
            <div className="think-connector">→</div>
            <div className="think-step reveal reveal-delay-4">
              <div className="step-num">04</div><div className="step-icon">🚀</div><div className="step-title">Campaign Execution</div>
              <div className="step-desc">Coordinating cross-functional execution across platforms, formats, and influencer touchpoints.</div>
            </div>
            <div className="think-connector">→</div>
            <div className="think-step reveal reveal-delay-4">
              <div className="step-num">05</div><div className="step-icon">📈</div><div className="step-title">Brand Impact</div>
              <div className="step-desc">Measuring visibility, sentiment, and engagement to refine and build compounding brand equity.</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT BRANDS NEED VS WHAT I BUILD (Consumer Psychology) */}
      <section className="psychology-section" id="psychology">
        <div className="container-custom">
          <div className="reveal">
            <p className="section-eyebrow">Translation Matrix</p>
            <h2 className="section-title">What Brands Need vs<br />What I <em>Build</em></h2>
            <p className="section-subtitle">Where advertising challenges become opportunities to create content that connects.</p>
          </div>

          <div className="psychology-grid">
            <div className="content-mockup reveal reveal-delay-1">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="phone-post">
                    <div className="post-header">
                      <div className="post-avatar"></div>
                      <div>
                        <div className="post-user">divya_bakshi</div>
                        <div className="post-time">Active now</div>
                      </div>
                    </div>
                    <div className="post-image-placeholder">Storytelling System</div>
                    <p className="post-caption">Audiences don't buy what you make; they buy how it makes them feel. Authentic stories convert faster than dry feature listings.</p>
                    <div className="post-engagement">
                      <span>❤ 1,840 likes</span>
                      <span>💬 120 comments</span>
                      <span>🔖 Save</span>
                    </div>
                  </div>

                  {/* Secondary Feed Content to eliminate bottom emptiness */}
                  <div className="phone-post-second">
                    <div className="post-header">
                      <div className="post-avatar avatar-mini"></div>
                      <div>
                        <div className="post-user">brand_insights</div>
                        <div className="post-time">2h ago</div>
                      </div>
                    </div>
                    <p className="post-caption-mini">High-performing content turns passive viewers into active community advocates.</p>
                    <div className="post-tags-mini">#BrandStrategy #AudienceFirst</div>
                  </div>

                  {/* App Bottom Navigation Bar */}
                  <div className="phone-bottom-nav">
                    <span className="nav-icon active">🏠</span>
                    <span className="nav-icon">🔍</span>
                    <span className="nav-icon">✨</span>
                    <span className="nav-icon">💬</span>
                    <span className="nav-icon">👤</span>
                  </div>
                </div>
                <div className="floating-card float-right">
                  <div className="float-text-group">
                    <div className="float-label">Insight Lifts</div>
                    <div className="float-lbl">Engagement Rate</div>
                  </div>
                  <div className="float-val">+42%</div>
                </div>
                <div className="floating-card float-left">
                  <div className="float-text-group">
                    <div className="float-label">Audience Focus</div>
                    <div className="float-lbl">Platform Natives</div>
                  </div>
                  <div className="float-val">Gen Z</div>
                </div>
              </div>
            </div>

            <div className="strategy-cards reveal reveal-delay-2">
              <div className="strat-card">
                <div className="strat-card-label">Low Engagement</div>
                <h3 className="strat-card-title">Audience-First Content Systems</h3>
                <p className="strat-card-desc">Instead of broadcasting generic messaging, create native social-first feedback loops. Craft hooks that stop the thumb and design platforms for high active conversions.</p>
              </div>
              <div className="strat-card">
                <div className="strat-card-label">Weak Storytelling</div>
                <h3 className="strat-card-title">Narrative-Led Communication</h3>
                <p className="strat-card-desc">Develop editorial-grade narrative arcs that build long-term emotional resonance, successfully translating products into identity hooks.</p>
              </div>
              <div className="strat-card">
                <div className="strat-card-label">Platform Inconsistency</div>
                <h3 className="strat-card-title">Integrated Digital Direction</h3>
                <p className="strat-card-desc">Coordinate multi-market assets to maintain a unified, high-end brand identity across reels, grids, websites, PR nodes, and influencer partnerships.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STRATEGY DESK */}
      <section className="desk-section" id="desk">
        <div className="container-custom">
          <p className="section-eyebrow">Inside My Workspace</p>
          <h2 className="section-title">Inside My <em>Strategy Desk</em></h2>
          <p className="section-subtitle">A digital blueprint of how I coordinate campaigns, map trends, and organize influencer workflows in real-time.</p>

          <div className="desk-board">
            {/* Item 1: Yellow sticky note */}
            <div className="desk-item desk-sticky" style={{ transform: "rotate(-2deg)" }}>
              <div className="sticky-top">Strategy Note</div>
              <div className="sticky-content">"Audience first. Always ask <strong>why</strong> before <strong>what</strong>."</div>
            </div>

            {/* Item 2: KPI widget */}
            <div className="desk-item desk-kpi">
              <span className="kpi-val">4.8%</span>
              <span className="kpi-label">Avg. Campaign<br />Engagement Rate</span>
            </div>

            {/* Item 3 & 4: Calendar widget */}
            <div className="desk-item desk-cal">
              <div className="cal-header">Content Pipeline &bull; May 2026</div>
              <div className="cal-grid">
                <div className="cal-day header">M</div>
                <div className="cal-day header">T</div>
                <div className="cal-day header">W</div>
                <div className="cal-day header">T</div>
                <div className="cal-day header">F</div>
                <div className="cal-day header">S</div>
                <div className="cal-day header">S</div>

                <div className="cal-day">1</div>
                <div className="cal-day">2</div>
                <div className="cal-day marked">3</div>
                <div className="cal-day">4</div>
                <div className="cal-day active">5</div>
                <div className="cal-day">6</div>
                <div className="cal-day">7</div>
                <div className="cal-day">8</div>
                <div className="cal-day today">9</div>
                <div className="cal-day">10</div>
                <div className="cal-day">11</div>
                <div className="cal-day marked">12</div>
                <div className="cal-day">13</div>
                <div className="cal-day">14</div>
              </div>
            </div>

            {/* Item 5: Blue sticky note */}
            <div className="desk-item desk-sticky blue" style={{ transform: "rotate(1.5deg)" }}>
              <div className="sticky-top">Insight Signal</div>
              <div className="sticky-content">Gen Z scrolls for <strong>identity</strong>, not just products. Align aesthetics with community values.</div>
            </div>

            {/* Item 6: Social Trend Signals */}
            <div className="desk-item desk-trend">
              <div className="sticky-top" style={{ color: "var(--gold-light)", borderBottom: "1px solid rgba(248,243,238,0.2)", paddingBottom: "6px" }}>Trend Signals</div>
              <div className="trend-item">
                <span className="trend-num">01</span>
                <span className="trend-text">Editorial Reels</span>
                <span className="trend-arrow">▲</span>
              </div>
              <div className="trend-item">
                <span className="trend-num">02</span>
                <span className="trend-text">Text Carousels</span>
                <span className="trend-arrow">▲</span>
              </div>
              <div className="trend-item">
                <span className="trend-num">03</span>
                <span className="trend-text">Lofi Voice Notes</span>
                <span className="trend-arrow">▼</span>
              </div>
            </div>

            {/* Item 7 & 8: Influencer roster guide */}
            <div className="desk-item desk-influence">
              <div className="influence-header">Influencer Mix Strategy</div>
              <div className="influencer-chips">
                <div className="inf-chip">Lifestyle <span>(35%)</span></div>
                <div className="inf-chip">Art &amp; Design <span>(25%)</span></div>
                <div className="inf-chip">Travel / Places <span>(20%)</span></div>
                <div className="inf-chip">Music / Tech <span>(20%)</span></div>
              </div>
            </div>

            {/* Item 9: Pink sticky note */}
            <div className="desk-item desk-sticky pink" style={{ transform: "rotate(-1deg)" }}>
              <div className="sticky-top">Brand Guideline</div>
              <div className="sticky-content">Consistency builds trust. <strong>Integrated campaigns</strong> outperform isolated posts.</div>
            </div>

            {/* Item 10: KPI widget 2 */}
            <div className="desk-item desk-kpi">
              <span className="kpi-val">12+</span>
              <span className="kpi-label">Active Market<br />campaigns run</span>
            </div>

            {/* Item 11: Green sticky note */}
            <div className="desk-item desk-sticky green" style={{ transform: "rotate(2deg)" }}>
              <div className="sticky-top">Crisis Check</div>
              <div className="sticky-content">In reputation, <strong>40% faster response</strong> SLA stops sentiment spikes. Empathy first.</div>
            </div>

            {/* Item 12: KPI widget 3 */}
            <div className="desk-item desk-kpi">
              <span className="kpi-val">+35%</span>
              <span className="kpi-label">Online Sentiment<br />Score Lift</span>
            </div>
          </div>
        </div>
      </section>

      {/* THE STRATEGY STACK (Capabilities) */}
      <section className="skills-section" id="skills">
        <div className="container-custom">
          <div className="reveal">
            <p className="section-eyebrow">Technical Capabilities</p>
            <h2 className="section-title">The Strategy <em>Stack</em></h2>
            <p className="section-subtitle">Bridging campaign planning systems, target analytics, and execution triggers.</p>
          </div>

          <div className="skills-grid">
            <div className="skill-card reveal reveal-delay-1">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Meta Business Suite">
                  <path fill="#0081FB" d="M74.1 28.5c-5.9 0-10.8 3.2-15.4 8.8-4.4-5.4-9.4-8.8-15.6-8.8-12.5 0-22.1 10-22.1 22.8 0 12.6 9.6 22.2 21.6 22.2 6.6 0 11.7-3.5 16.2-9.3 4.4 5.7 9.4 9.3 15.5 9.3 12.2 0 22-9.7 22-22.5 0-12.6-9.9-22.5-22.2-22.5zm-31.5 34.7c-7.2 0-12.8-5.5-12.8-12.2 0-6.8 5.6-12.2 12.8-12.2 4.9 0 8.9 3.1 12.8 8.4l-7.6 9.3c-1.6-2.3-3.4-3.7-5.4-3.7-2.2 0-3.8 1.6-3.8 3.9 0 2.3 1.6 3.9 3.8 3.9 1.7 0 3.3-1.1 4.7-2.9l7.6 9.3c-3.6 3.9-7.6-3.8-12.1-3.8zm31.5 0c-5.2 0-9.2-3.4-13.1-8.9l7.6-9.3c1.6 2.3 3.5 3.8 5.5 3.8 2.2 0 3.8-1.6 3.8-3.9 0-2.3-1.6-3.9-3.8-3.9-1.7 0-3.3 1.1-4.7 2.9l-7.6-9.3c3.6-3.8 7.6 4.2 12.3 4.2 7.2 0 12.8 5.5 12.8 12.2 0 6.7-5.6 12.2-12.8 12.2z"/>
                </svg>
              </span>
              <h3 className="skill-name">Meta Business Suite</h3>
              <p className="skill-sub">Ad planning, budget allocation, segment targets, and Campaign Management.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-2">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Google Ads & Analytics">
                  <path fill="#4285F4" d="M21.5 69.5 L46.5 26.2 C49.2 21.5 55.2 19.9 59.9 22.6 C64.6 25.3 66.2 31.3 63.5 36 L38.5 79.3 C35.8 84 29.8 85.6 25.1 82.9 C20.4 80.2 18.8 74.2 21.5 69.5 Z"/>
                  <path fill="#FBBC04" d="M78.5 69.5 L53.5 26.2 C50.8 21.5 44.8 19.9 40.1 22.6 C35.4 25.3 33.8 31.3 36.5 36 L61.5 79.3 C64.2 84 70.2 85.6 74.9 82.9 C79.6 80.2 81.2 74.2 78.5 69.5 Z"/>
                  <circle cx="28.5" cy="74.5" r="11.5" fill="#34A853"/>
                </svg>
              </span>
              <h3 className="skill-name">Google Ads &amp; Analytics</h3>
              <p className="skill-sub">Search & Display campaigns, keyword modeling, traffic analytics, and tracking dashboards.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
                <span className="skill-dot"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-3">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="DV360">
                  <path fill="#4285F4" d="M15 25 C15 19.477 19.477 15 25 15 L55 15 C66.046 15 75 23.954 75 35 C75 46.046 66.046 55 55 55 L25 55 C19.477 55 15 50.523 15 45 Z"/>
                  <path fill="#0F9D58" d="M45 45 C45 39.477 49.477 35 55 35 L85 35 C90.523 35 95 39.477 95 45 L95 75 C95 80.523 90.523 85 85 85 L55 85 C44.046 85 35 76.046 35 65 Z"/>
                  <polygon fill="#FFFFFF" points="40,30 60,40 40,50"/>
                </svg>
              </span>
              <h3 className="skill-name">DV360</h3>
              <p className="skill-sub">Programmatic media buying, audience targeting, campaign execution, and video strategy.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-4">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Salesforce">
                  <path fill="#00A1E0" d="M40.8 24c4.8-5.2 11.8-8.4 19.5-8.4 12.8 0 23.4 9.2 25.5 21.5 5.8 2 10 7.5 10 14 0 7.9-6.4 14.3-14.3 14.3h-1.7c-2.1 11.1-11.8 19.4-23.5 19.4-8.3 0-15.6-4.2-20-10.6-3.3 3.3-7.9 5.4-12.9 5.4-9.7 0-17.6-7.9-17.6-17.6 0-7.3 4.5-13.5 10.9-16.2-1-2.6-1.6-5.4-1.6-8.3 0-11.1 9-20.1 20.1-20.1 2 0 3.9.3 5.6.9z"/>
                </svg>
              </span>
              <h3 className="skill-name">Salesforce</h3>
              <p className="skill-sub">Profiling customer segments, journey mapping, and lead nurturing pipelines.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
                <span className="skill-dot"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-5">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="GWI">
                  <rect width="100" height="100" rx="20" fill="#0D0E15"/>
                  <path fill="#5334F5" d="M22 30h23c13 0 22 8 22 20s-9 20-22 20H22V30zm12 10v20h10c7 0 11-4 11-10s-4-10-11-10H34z"/>
                  <circle cx="76" cy="65" r="7" fill="#FF5E36"/>
                </svg>
              </span>
              <h3 className="skill-name">GWI</h3>
              <p className="skill-sub">Global consumer insights, audience profiling, trend analysis, and market research.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-6">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Zapier">
                  <rect width="100" height="100" rx="20" fill="#FF4A00"/>
                  <path fill="#FFFFFF" d="M22 68h56v10H22zm23-48h13L38 58H25zm13 16h17v10H58z"/>
                </svg>
              </span>
              <h3 className="skill-name">Zapier</h3>
              <p className="skill-sub">Workflow automations, tool integrations, and automatic pipeline synchronization.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot full"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-7">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Microsoft Office">
                  <rect x="16" y="16" width="31" height="31" fill="#F25022"/>
                  <rect x="53" y="16" width="31" height="31" fill="#7FBA00"/>
                  <rect x="16" y="53" width="31" height="31" fill="#00A4EF"/>
                  <rect x="53" y="53" width="31" height="31" fill="#FFB900"/>
                </svg>
              </span>
              <h3 className="skill-name">Microsoft Office</h3>
              <p className="skill-sub">Detailed campaign pitch decks, planning spreadsheets, and executive reports.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot full"></span>
              </div>
            </div>

            <div className="skill-card reveal reveal-delay-8">
              <span className="skill-icon">
                <svg width="36" height="36" viewBox="0 0 100 100" fill="none" aria-label="Similarweb">
                  <circle cx="50" cy="50" r="46" fill="#171C28"/>
                  <path fill="#FF671B" d="M68.5 24C57.45 24 48.5 32.95 48.5 44C48.5 55.05 57.45 64 68.5 64C79.55 64 88.5 55.05 88.5 44C88.5 32.95 79.55 24 68.5 24Z"/>
                  <path fill="#FFFFFF" d="M48 20C34.75 20 24 30.75 24 44C24 57.25 34.75 68 48 68C50.6 68 53.1 67.58 55.4 66.8C48.5 63.9 43.6 57.1 43.6 49.2C43.6 39.5 50.3 31.4 59.4 29.2C55.9 23.3 49.6 20 48 20Z"/>
                </svg>
              </span>
              <h3 className="skill-name">Similarweb</h3>
              <p className="skill-sub">Web traffic analytics, digital market intelligence, competitor benchmarking, and traffic sources.</p>
              <div className="skill-level">
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot filled"></span>
                <span className="skill-dot"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND AUDIT DIAGNOSTIC TOOL */}
      <section className="audit-section" id="audit">
        <div className="container-custom">
          <div className="audit-intro reveal">
            <p className="section-eyebrow">BRAND IN FOCUS</p>
            <h2 className="section-title">Interactive Brand <em>Audit</em></h2>
            <p className="section-subtitle">Select one of Divya's portfolio brands to inspect the diagnostic core issue,<br /> strategic gap, and recommendation.</p>
          </div>

          {/* Audit Tab buttons */}
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginBottom: "36px", flexWrap: "wrap" }} className="reveal">
            <button
              onClick={() => setActiveAuditBrand("godrej")}
              style={{
                padding: "10px 24px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 600,
                backgroundColor: activeAuditBrand === "godrej" ? "var(--burgundy)" : "white",
                color: activeAuditBrand === "godrej" ? "white" : "var(--charcoal)",
                border: "1px solid var(--blush)",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              Godrej Properties × Blue Star
            </button>
            <button
              onClick={() => setActiveAuditBrand("gaana")}
              style={{
                padding: "10px 24px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 600,
                backgroundColor: activeAuditBrand === "gaana" ? "var(--burgundy)" : "white",
                color: activeAuditBrand === "gaana" ? "white" : "var(--charcoal)",
                border: "1px solid var(--blush)",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              Gaana.com
            </button>
            <button
              onClick={() => setActiveAuditBrand("mahindra")}
              style={{
                padding: "10px 24px",
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: "0.72rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 600,
                backgroundColor: activeAuditBrand === "mahindra" ? "var(--burgundy)" : "white",
                color: activeAuditBrand === "mahindra" ? "white" : "var(--charcoal)",
                border: "1px solid var(--blush)",
                borderRadius: "4px",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              Club Mahindra
            </button>
          </div>

          <div className="audit-board reveal">
            <div className="audit-header">
              <h3 className="audit-header-title">
                {activeAuditBrand === "godrej" && "Madison World × Godrej Properties × Blue Star"}
                {activeAuditBrand === "gaana" && "Gamma Gaana"}
                {activeAuditBrand === "mahindra" && "Gozoop × Club Mahindra"}
              </h3>
            </div>
            <div className="audit-body">
              <div className="audit-grid">
                <div className="audit-item audit-issue">
                  <div className="audit-item-icon">⚠️</div>
                  <span className="audit-item-type">Core Issue</span>
                  <h4 className="audit-item-title">Diagnostic Bottleneck</h4>
                  <p className="audit-item-desc">{auditGaps[activeAuditBrand].issue}</p>
                </div>
                <div className="audit-item audit-gap">
                  <div className="audit-item-icon">🧩</div>
                  <span className="audit-item-type">Strategic Gap</span>
                  <h4 className="audit-item-title">System Misalignment</h4>
                  <p className="audit-item-desc">{auditGaps[activeAuditBrand].gap}</p>
                </div>
                <div className="audit-item audit-oppo">
                  <div className="audit-item-icon">💡</div>
                  <span className="audit-item-type">Opportunity</span>
                  <h4 className="audit-item-title">Avenue for Lift</h4>
                  <p className="audit-item-desc">{auditGaps[activeAuditBrand].oppo}</p>
                </div>
                <div className="audit-item audit-reco">
                  <div className="audit-item-icon">🎯</div>
                  <span className="audit-item-type">Recommendation</span>
                  <h4 className="audit-item-title">Strategic Response</h4>
                  <p className="audit-item-desc">{auditGaps[activeAuditBrand].reco}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER TIMELINE */}
      <section className="timeline-section" id="timeline">
        <div className="container-custom">
          <div className="reveal">
            <p className="section-eyebrow">Professional History</p>
            <h2 className="section-title">The Career <em>Timeline</em></h2>
            <p className="section-subtitle">Tracing my path through leading agencies, digital strategies, and client-side campaigns.</p>
          </div>

          <div className="timeline">
            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2024 — Present</span>
              <h3 className="timeline-role">Media Planning Manager</h3>
              <div className="timeline-company">Madison World</div>
              <p className="timeline-story">Directing digital initiatives and multi-market communications for Godrej Properties &amp; Blue Star. Standardizing guidelines across regional sub-offices to unify branding and boost conversion rates.</p>
              <div className="timeline-tags">
                <span className="timeline-tag">Brand Communication</span>
                <span className="timeline-tag">Campaign Strategy</span>
                <span className="timeline-tag">Influencer Strategy</span>
              </div>
            </div>

            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <span className="timeline-date">2023</span>
              <h3 className="timeline-role">Social Media &amp; Content Strategist</h3>
              <div className="timeline-company">Gamma Gaana</div>
              <p className="timeline-story">Managed daily content streams, real-time trend monitoring, and active music-streaming engagement challenges that drove a major YoY comments expansion.</p>
              <div className="timeline-tags">
                <span className="timeline-tag">Content Direction</span>
                <span className="timeline-tag">Trend Analysis</span>
                <span className="timeline-tag">Audience Retention</span>
              </div>
            </div>

            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <span className="timeline-date"> 2021</span>
              <h3 className="timeline-role">Brand Reputation Management</h3>
              <div className="timeline-company">Gozoop Group</div>
              <p className="timeline-story">Managed online brand reputation for Club Mahindra by developing customer-centric response guidelines for customer feedback and coordinating travel influencer collaborations to enhance brand perception and engagement.</p>
              <div className="timeline-tags">
                <span className="timeline-tag">Brand Reputation</span>
                <span className="timeline-tag">Influencer Sourcing</span>
                <span className="timeline-tag">Online Reputation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND IMPACT GRID */}
      <section className="impact-section" id="impact">
        <div className="container-custom">
          <div className="impact-header reveal">
            <p className="section-eyebrow">Strategic Value</p>
            <h2 className="section-title">Measurable Brand <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Impact</em></h2>
          </div>

          <div className="impact-grid reveal">
            <div className="impact-item">
              <span className="impact-num">5+</span>
              <span className="impact-label">Regional Markets<br />Coordinated</span>
            </div>
            <div className="impact-item">
              <span className="impact-num">+32%</span>
              <span className="impact-label">Engagement Lift<br />Above Benchmark</span>
            </div>
            <div className="impact-item">
              <span className="impact-num">+35%</span>
              <span className="impact-label">Online Sentiment<br />Score Lift</span>
            </div>
            <div className="impact-item">
              <span className="impact-num">3×</span>
              <span className="impact-label">Organic Social Shares<br />Scale-Up</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-bg-text">CONNECT</div>
        <div className="contact-inner reveal">
          <p className="section-eyebrow">Get In Touch</p>
          <h2 className="contact-headline">Let's build a brand people <em>feel.</em></h2>
          <p className="contact-sub">Always open to discussions about brand strategy, digital campaigns, influencer initiatives, or client-side marketing manager roles.</p>
          <div className="contact-links">
            <a href="mailto:bakshidivya01@gmail.com" className="contact-link">
              <span className="contact-link-icon">✉</span> bakshidivya01@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/divya-bakshi-4359581b3/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-icon">🔗</span> LinkedIn Profile
            </a>
            <a href="/Divya_Resume.pdf" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="contact-link-icon">⬇</span> View Resume / CV
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span className="footer-name">DB</span>
        <span className="footer-copy">&copy; 2026 Divya Bakshi. All rights reserved.</span>
      </footer>
    </>
  );
}
