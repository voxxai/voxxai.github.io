"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Copy, X } from "lucide-react";
import { locales, type Locale } from "@/data/i18n";
import { sectionIds, type SectionId } from "@/data/sections";
import { contactEmail, socials } from "@/data/socials";
import { LanguageProvider, useLanguage } from "@/components/site/LanguageProvider";
import { InfraPlayground } from "@/components/site/InfraPlayground";
import { SocialIcon } from "@/components/site/SocialIcon";
import {
  BeamBorder,
  ClickSparks,
  EmberField,
  MagneticButton,
  MagneticLink,
  MagnifyDock,
  PulseDot,
  Reveal,
  SPRING,
  ScrambleText,
  ShinyText,
  SpotlightCard,
  TiltHero,
} from "@/components/site/primitives";

function keepTimelinePhrases(role: string) {
  return role
    .replace(/(\d{4}) – /g, "$1\u00a0–\u00a0")
    .replace(/ (Grade|Cijfer) 8$/, " $1\u00a08")
    .replace(/(Sep|Feb|Jul|Jan|sep\.|feb\.|jul\.|jan\.) (\d{4})/g, "$1\u00a0$2");
}

function Wordmark() {
  const { t } = useLanguage();
  const clicks = useRef({ count: 0, last: 0 });
  const [found, setFound] = useState(false);

  useEffect(() => {
    if (!found) return;
    const timer = window.setTimeout(() => setFound(false), 4000);
    return () => window.clearTimeout(timer);
  }, [found]);

  return (
    <div className="vx-wordmark-wrap">
      <a
        className="vx-wordmark"
        href="#top"
        aria-label={t.wordmark}
        onClick={() => {
          const now = Date.now();
          clicks.current.count = now - clicks.current.last < 1500 ? clicks.current.count + 1 : 1;
          clicks.current.last = now;
          if (clicks.current.count === 5) {
            setFound(true);
            clicks.current.count = 0;
          }
        }}
      >
        <ShinyText>voxxai</ShinyText>
        <span className="vx-wordmark-mark">{"//"}</span>
      </a>
      <span className={`vx-logo-secret${found ? " is-found" : ""}`} role="status">
        {found ? t.easterEgg : ""}
      </span>
    </div>
  );
}

function LanguageSwitch({
  motionEnabled,
  onSwitch,
}: {
  motionEnabled: boolean;
  onSwitch: (locale: Locale) => void;
}) {
  const { locale, setLocale, t } = useLanguage();
  const animate = motionEnabled;
  const [pulse, setPulse] = useState<"en" | "nl" | null>(null);

  function choose(next: Locale) {
    if (next === locale) return;
    setLocale(next);
    onSwitch(next);
    if (!animate) return;
    setPulse(next);
    window.setTimeout(() => setPulse((current) => (current === next ? null : current)), 280);
  }

  return (
    <div className={`vx-lang${pulse ? ` is-pulse-${pulse}` : ""}`} role="group" aria-label={t.langGroup}>
      {locales.map((item) => (
        <motion.button
          key={item}
          type="button"
          aria-pressed={locale === item}
          onClick={() => choose(item)}
          whileTap={animate ? { scale: 0.94 } : undefined}
          transition={animate ? SPRING : { duration: 0 }}
        >
          {locale === item ? (
            <motion.span
              className="vx-lang-pill"
              layoutId="lang-pill"
              transition={animate ? SPRING : { duration: 0 }}
            />
          ) : null}
          {item.toUpperCase()}
        </motion.button>
      ))}
    </div>
  );
}

function HomePageContent({ year }: { year: number }) {
  const { t, locale } = useLanguage();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<SectionId>("top");
  const [scrolled, setScrolled] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const [langShift, setLangShift] = useState<"en" | "nl" | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const shiftTimer = useRef(0);
  const motionLive = motionOn && !reduce;

  function beginLangShift(next: Locale) {
    window.clearTimeout(shiftTimer.current);
    if (!motionLive) {
      setLangShift(null);
      return;
    }
    setLangShift(next);
    shiftTimer.current = window.setTimeout(() => setLangShift(null), 360);
  }
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const detail = t.projects.find((project) => project.id === detailId) ?? null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 64;
      if (atBottom) {
        setActive("about");
        return;
      }
      const marker = window.innerHeight * 0.38;
      let current: SectionId = "top";
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= marker) current = id;
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.setAttribute("closedby", "any");
    if (detail) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [detail]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={`vx-site${motionOn ? "" : " is-still"}${langShift ? ` is-lang-shift is-lang-${langShift}` : ""}`}
      lang={locale}
    >
      <div className="vx-aurora" aria-hidden="true" />
      <EmberField enabled={motionOn} />
      <ClickSparks enabled={motionOn} />
      {langShift ? <span className={`vx-lang-sweep is-${langShift}`} aria-hidden="true" /> : null}

      <a className="vx-skip" href="#projects">
        <ScrambleText text={t.skip} enabled={motionLive} />
      </a>

      <header className={`vx-header${scrolled ? " is-scrolled" : ""}`}>
        <Wordmark />
        <div className="vx-header-meta">
          <LanguageSwitch motionEnabled={motionLive} onSwitch={beginLangShift} />
          <span className="vx-status-pill">
            <PulseDot />
            Gilian / Voxxai
          </span>
          <button
            type="button"
            className="vx-chip"
            aria-pressed={!motionOn}
            onClick={() => {
              setMotionOn((value) => {
                if (value) {
                  window.clearTimeout(shiftTimer.current);
                  setLangShift(null);
                }
                return !value;
              });
            }}
          >
            <ScrambleText text={motionOn ? t.pauseMotion : t.playMotion} enabled={motionLive} />
          </button>
        </div>
      </header>

      <main id="main">
        <section className="vx-hero" id="top" aria-labelledby="intro-title">
          <div className="vx-shell vx-hero-grid">
            <Reveal className="vx-hero-copy">
              <p className="vx-kicker"><ScrambleText text={t.heroKicker} enabled={motionLive} /></p>
              <h1 id="intro-title">
                <ScrambleText text={t.heroTitle} enabled={motionLive} />
              </h1>
              <p className="vx-lead"><ScrambleText text={t.heroLead} enabled={motionLive} /></p>
              <div className="vx-actions">
                <MagneticLink href="#projects" className="vx-btn vx-btn-primary">
                  <ScrambleText text={t.ctaProjects} enabled={motionLive} /> <ArrowDownRight size={18} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href="#about" className="vx-btn">
                  <ScrambleText text={t.ctaAbout} enabled={motionLive} /> <ArrowDownRight size={16} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href="https://github.com/voxxai" className="vx-btn" external>
                  <SocialIcon id="github" />
                  <ScrambleText text={t.ctaGithub} enabled={motionLive} /> <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticLink>
              </div>
            </Reveal>

            <TiltHero className="vx-hero-card">
              <BeamBorder>
                <div className="vx-portrait">
                    <Image
                    src="/castle-portrait.webp"
                    alt={t.portraitAlt}
                    fill
                    priority
                    sizes="(max-width:760px) 70vw, 42vw"
                    className="vx-portrait-image"
                  />
                  <span className="vx-portrait-tag"><ScrambleText text={t.portraitTag} enabled={motionLive} /></span>
                </div>
              </BeamBorder>
            </TiltHero>
          </div>
        </section>

        <section className="vx-section" id="projects" aria-labelledby="projects-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker"><ScrambleText text={t.projectsKicker} enabled={motionLive} /></p>
                <h2 id="projects-title">
                  <ScrambleText text={t.projectsTitle} enabled={motionLive} />
                </h2>
              </div>
              <p><ScrambleText text={t.projectsLead} enabled={motionLive} /></p>
            </Reveal>

            <LayoutGroup>
              <div className="vx-bento vx-bento-projects">
                {t.projects.map((project) => (
                  <SpotlightCard key={project.id} labelledBy={`${project.id}-title`}>
                    <motion.button
                      type="button"
                      className="vx-project-hit"
                      layoutId={`project-${project.id}`}
                      onClick={() => setDetailId(project.id)}
                    >
                      <p className="vx-card-kicker"><ScrambleText text={project.kicker} enabled={motionLive} /></p>
                      <h3 id={`${project.id}-title`}><ScrambleText text={project.title} enabled={motionLive} /></h3>
                      <p><ScrambleText text={project.summary} enabled={motionLive} /></p>
                      <ul className="vx-tags">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <span className="vx-open-hint"><ScrambleText text={t.inspect} enabled={motionLive} /></span>
                    </motion.button>
                  </SpotlightCard>
                ))}
              </div>

              <dialog
                ref={dialogRef}
                className="vx-dialog"
                aria-labelledby="project-dialog-title"
                onClose={() => setDetailId(null)}
              >
                {detail ? (
                  <motion.div
                    className="vx-dialog-panel"
                    layoutId={reduce ? undefined : `project-${detail.id}`}
                    transition={reduce ? { duration: 0 } : SPRING}
                  >
                    <form method="dialog">
                      <button type="submit" className="vx-dialog-close" aria-label={t.closeProject} autoFocus>
                        <X size={16} aria-hidden="true" />
                      </button>
                    </form>
                    <p className="vx-kicker"><ScrambleText text={detail.kicker} enabled={motionLive} /></p>
                    <h2 id="project-dialog-title"><ScrambleText text={detail.title} enabled={motionLive} /></h2>
                    <p className="vx-lead"><ScrambleText text={detail.description} enabled={motionLive} /></p>
                    <ul className="vx-highlights">
                      {detail.highlights.map((item) => (
                        <li key={item}><ScrambleText text={item} enabled={motionLive} /></li>
                      ))}
                    </ul>
                    <p className="vx-note"><ScrambleText text={detail.note} enabled={motionLive} /></p>
                    <ul className="vx-tags">
                      {detail.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {detail.href ? (
                      <a className="vx-btn" href={detail.href} target="_blank" rel="noreferrer">
                        <ScrambleText text={detail.hrefLabel ?? ""} enabled={motionLive} /> <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="vx-private"><ScrambleText text={t.privateBadge} enabled={motionLive} /></p>
                    )}
                  </motion.div>
                ) : null}
              </dialog>
            </LayoutGroup>
          </div>
        </section>

        <section className="vx-section" id="infra" aria-labelledby="infra-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker"><ScrambleText text={t.infraKicker} enabled={motionLive} /></p>
                <h2 id="infra-title">
                  <ScrambleText text={t.infraTitle} enabled={motionLive} />
                </h2>
              </div>
              <p><ScrambleText text={t.infraLead} enabled={motionLive} /></p>
            </Reveal>
            <InfraPlayground motionEnabled={motionOn && !reduce} />
          </div>
        </section>

        <section className="vx-section" id="about" aria-labelledby="about-title">
          <div className="vx-shell vx-about-grid">
            <Reveal>
              <p className="vx-kicker"><ScrambleText text={t.aboutKicker} enabled={motionLive} /></p>
              <h2 id="about-title">
                <ScrambleText text={t.aboutTitle} enabled={motionLive} />
              </h2>
              <p className="vx-lead"><ScrambleText text={t.aboutLead} enabled={motionLive} /></p>
              <p className="vx-card-kicker vx-stack-label"><ScrambleText text={t.pillarsTitle} enabled={motionLive} /></p>
              <ul className="vx-pillars">
                {t.pillars.map((pillar) => (
                  <li key={pillar.title}>
                    <strong><ScrambleText text={pillar.title} enabled={motionLive} /></strong>
                    <span><ScrambleText text={pillar.lead} enabled={motionLive} /></span>
                  </li>
                ))}
              </ul>
              <p className="vx-card-kicker vx-stack-label"><ScrambleText text={t.timelineTitle} enabled={motionLive} /></p>
              <ol className="vx-timeline">
                {t.timeline.map((item) => (
                  <li key={item.title}>
                    <strong><ScrambleText text={item.title} enabled={motionLive} /></strong>
                    {item.roles.map((role) => (
                      <span key={role}><ScrambleText text={keepTimelinePhrases(role)} enabled={motionLive} /></span>
                    ))}
                  </li>
                ))}
              </ol>
              <p className="vx-card-kicker vx-stack-label"><ScrambleText text={t.stackTitle} enabled={motionLive} /></p>
              <ul className="vx-tags">
                {t.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <SpotlightCard labelledBy="contact-title">
              <div id="contact">
                <p className="vx-card-kicker"><ScrambleText text={t.navContact} enabled={motionLive} /></p>
                <h3 id="contact-title"><ScrambleText text={t.contactTitle} enabled={motionLive} /></h3>
                <p><ScrambleText text={t.contactLead} enabled={motionLive} /></p>
                <div className="vx-contact-row">
                  <a className="vx-email" href={`mailto:${contactEmail}`}>
                    {contactEmail} <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                  <MagneticButton
                    className="vx-btn"
                    onClick={copyEmail}
                    label={copied ? t.emailCopied : t.copyEmail}
                  >
                    <Copy size={16} aria-hidden="true" />
                    <ScrambleText text={copied ? t.copied : t.copyEmail} enabled={motionLive} />
                  </MagneticButton>
                </div>
                <p className="vx-card-kicker vx-stack-label"><ScrambleText text={t.socialsTitle} enabled={motionLive} /></p>
                <div className="vx-contact-socials">
                  {socials.map((item) => (
                    <MagneticLink
                      key={item.id}
                      href={item.href}
                      className="vx-social"
                      external
                      strength={0.08}
                      maxTravel={4}
                    >
                      <SocialIcon id={item.id} />
                      {item.label}
                    </MagneticLink>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>
      </main>

      <footer className="vx-footer">
        <div className="vx-shell">
          <span>
            © {year} {t.footerMark}
          </span>
          <a href="/privacy.html" lang="nl">
            <ScrambleText text={t.privacy} enabled={motionLive} />
          </a>
          <a href="#top"><ScrambleText text={t.backTop} enabled={motionLive} /></a>
        </div>
      </footer>

      <MagnifyDock
        items={t.sections.map((section) => ({ id: section.id, label: section.label, href: `#${section.id}` }))}
        active={active}
        label={t.dockLabel}
        scramble={motionLive}
      />
    </div>
  );
}

export function HomeExperience({ year }: { year: number }) {
  return (
    <LanguageProvider>
      <HomePageContent year={year} />
    </LanguageProvider>
  );
}
