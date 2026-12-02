"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Container,
  Database,
  Download,
  Flame,
  Mail,
  MapPin,
  Menu,
  Palette,
  PenTool,
  Phone,
  Rocket,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import ContactForm from "./ContactForm";

const RESUME_URL =
  "https://docs.google.com/document/d/1aCsC9aEFjGXJJfrPuwrKg46Q4rhIkNdmXC1-XZMNSpM/edit?tab=t.97772lb2p596#heading=h.zi7mtip6oes9";
const EMAIL = "ashishsky619@gmail.com";
const PHONE_DISPLAY = "+975 77296119";
const PHONE_LINK = "+97577296119";
const LINKEDIN = "https://www.linkedin.com/in/ashish-rai-776022383/";
const TWITTER = "https://twitter.com/AshishR43228723";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

const skills = [
  { label: "Phoenix Framework", pct: 55, icon: Flame },
  { label: "JavaScript / TypeScript", pct: 70, icon: Code2 },
  { label: "CSS / Tailwind", pct: 90, icon: Palette },
  { label: "PostgreSQL", pct: 60, icon: Database },
  { label: "Docker", pct: 75, icon: Container },
];

const process = [
  { num: "01", title: "Discover", icon: Search, desc: "Understand the goals, audience and business needs through conversations and research." },
  { num: "02", title: "Design", icon: PenTool, desc: "Wireframes, prototypes and high-fidelity mockups, refined until every pixel earns its place." },
  { num: "03", title: "Develop", icon: Code2, desc: "Clean, tested and performant code with Phoenix LiveView and modern frontend tools." },
  { num: "04", title: "Deliver", icon: Rocket, desc: "Smooth deployment, documentation and ongoing support so the work keeps paying off." },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z" />
    </svg>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");

    // No IntersectionObserver (very old browsers): leave everything visible.
    if (!("IntersectionObserver" in window)) return;

    root.classList.add("js");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove("js");
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="page">
      {/* ───────── NAV ───────── */}
      <header className={`nav ${scrolled ? "scrolled" : ""} ${menuOpen ? "open" : ""}`}>
        <nav className="container nav-inner" aria-label="Main">
          <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
            Ashish<span>.</span>
          </a>

          <div className="nav-right">
            <ul id="nav-menu" className="nav-links">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setMenuOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary btn-sm nav-cta">
              Let&apos;s talk
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* ───────── HERO ───────── */}
        <section id="home" className="hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="status-pill fade-up d1">
                <span className="status-dot" aria-hidden="true" />
                Available for new projects
              </span>

              <h1 className="fade-up d2">
                Hi, I&apos;m Ashish Rai
                <span className="gradient-text">Software Engineer</span>
              </h1>

              <p className="hero-summary fade-up d3">
                I build fast, beautiful and accessible web applications. Every line of code is written
                with purpose, precision and performance in mind.
              </p>

              <div className="hero-actions fade-up d4">
                <a href="#contact" className="btn btn-primary">
                  Get in touch <ArrowRight />
                </a>
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Download /> View resume
                </a>
              </div>

              <dl className="hero-stats fade-up d5">
                <div>
                  <dt className="stat-label">Experience</dt>
                  <dd className="stat-value">1+ yr</dd>
                </div>
                <div>
                  <dt className="stat-label">Core skills</dt>
                  <dd className="stat-value">{skills.length}</dd>
                </div>
                <div>
                  <dt className="stat-label">Based in</dt>
                  <dd className="stat-value">Thimphu</dd>
                </div>
              </dl>
            </div>

            <div className="hero-visual fade-up d3">
              <div className="portrait">
                <div className="portrait-inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/image.png" alt="Portrait of Ashish Rai" />
                </div>
                <div className="portrait-badge">
                  <Briefcase />
                  <div>
                    Software Engineer
                    <small>@ T3 Cloud</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <SectionHead eyebrow="My journey" title="Experience" />

            <article className="card exp-card reveal">
              <span className="icon-chip">
                <Briefcase />
              </span>
              <div>
                <div className="exp-top">
                  <div>
                    <h3 className="exp-role">Junior Software Engineer</h3>
                    <p className="exp-company">T3 Cloud</p>
                  </div>
                  <span className="exp-date">2025 — Present</span>
                </div>
                <p className="exp-desc">
                  Contributing to full-stack development with Phoenix and Next.js. Building hands-on
                  experience with PostgreSQL, Docker and agile workflows while growing fast in a
                  professional team.
                </p>
                <div className="tags">
                  {["Phoenix", "Next.js", "PostgreSQL", "Docker", "Agile"].map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ───────── SKILLS ───────── */}
        <section id="skills" className="section">
          <div className="container">
            <SectionHead
              eyebrow="What I know"
              title="Skills & tools"
              sub="The stack I use day to day to design, build and ship products."
            />

            <div className="skills-grid">
              {skills.map(({ label, pct, icon: Icon }) => (
                <div key={label} className="card card-hover skill-card reveal">
                  <div className="skill-head">
                    <span className="icon-chip">
                      <Icon strokeWidth={1.75} />
                    </span>
                    <span className="skill-name">{label}</span>
                  </div>
                  <div className="skill-meta">
                    <span>Proficiency</span>
                    <b>{pct}%</b>
                  </div>
                  <div
                    className="skill-bar"
                    role="progressbar"
                    aria-label={`${label} proficiency`}
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div className="skill-fill" style={{ "--w": `${pct}%` } as CSSProperties} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── PROCESS ───────── */}
        <section id="process" className="section section-alt">
          <div className="container">
            <SectionHead eyebrow="How I work" title="A simple, proven process" />

            <div className="process-grid">
              {process.map(({ num, title, desc, icon: Icon }) => (
                <div key={num} className="card card-hover process-card reveal">
                  <span className="process-num">{num}</span>
                  <span className="icon-chip" aria-hidden="true">
                    <Icon strokeWidth={1.75} />
                  </span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── WORK ───────── */}
        <section id="work" className="section">
          <div className="container">
            <SectionHead eyebrow="My work" title="Selected projects" />

            <div className="work-grid">
              <article className="card card-hover work-card reveal">
                <div className="work-thumb">
                  <span>PlayBT</span>
                </div>
                <div className="work-body">
                  <h3 className="work-title">
                    PlayBT Platform <ArrowUpRight aria-hidden="true" />
                  </h3>
                  <p className="work-desc">
                    A real-time platform built with Phoenix LiveView for fast, interactive experiences
                    without a heavy frontend.
                  </p>
                  <div className="tags">
                    <span className="tag">Phoenix</span>
                    <span className="tag">LiveView</span>
                    <span className="tag">PostgreSQL</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section section-alt">
          <div className="container contact-wrap">
            <div className="section-head contact-head reveal">
              <p className="eyebrow">Get in touch</p>
              <h2 className="section-title">
                Let&apos;s build something <span className="gradient-text">great together</span>
              </h2>
              <p className="section-sub">
                Have a project in mind or just want to say hi? Send a message and I&apos;ll get back to
                you within a day or two.
              </p>
            </div>

            <div className="contact-list reveal">
              <a href={`mailto:${EMAIL}`} className="card contact-item">
                <span className="icon-chip"><Mail /></span>
                <div>
                  <small>Email</small>
                  <span>{EMAIL}</span>
                </div>
              </a>
              <a href={`tel:${PHONE_LINK}`} className="card contact-item">
                <span className="icon-chip"><Phone /></span>
                <div>
                  <small>Phone</small>
                  <span>{PHONE_DISPLAY}</span>
                </div>
              </a>
              <div className="card contact-item">
                <span className="icon-chip"><MapPin /></span>
                <div>
                  <small>Location</small>
                  <span>Thimphu, Bhutan</span>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} Ashish Rai · Built with Next.js <Sparkles size={13} style={{ display: "inline", verticalAlign: "-2px" }} />
          </p>
          <div className="socials">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="social" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a href={TWITTER} target="_blank" rel="noopener noreferrer" className="social" aria-label="X (Twitter)">
              <XIcon />
            </a>
            <a href={`mailto:${EMAIL}`} className="social" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
