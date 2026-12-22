"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Copy, Github, Mail, X } from "lucide-react";
import { locales } from "@/data/i18n";
import { sectionIds, type SectionId } from "@/data/sections";
import { contactEmail, socials, twitchUrl } from "@/data/socials";
import { LanguageProvider, useLanguage } from "@/components/site/LanguageProvider";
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

function LanguageSwitch() {
  const { locale, setLocale, t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <div className="vx-lang" role="group" aria-label={t.langGroup}>
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={locale === item}
          onClick={() => setLocale(item)}
        >
          {locale === item ? (
            <motion.span
              className="vx-lang-pill"
              layoutId="lang-pill"
              transition={reduce ? { duration: 0 } : SPRING}
            />
          ) : null}
          {item.toUpperCase()}
        </button>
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
  const [detailId, setDetailId] = useState<string | null>(null);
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
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id;
        if (id && sectionIds.includes(id as SectionId)) {
          setActive(id as SectionId);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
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
    <div className={`vx-site${motionOn ? "" : " is-still"}`} lang={locale}>
      <div className="vx-aurora" aria-hidden="true" />
      <EmberField enabled={motionOn} />
      <ClickSparks enabled={motionOn} />

      <a className="vx-skip" href="#projects">
        {t.skip}
      </a>

      <header className={`vx-header${scrolled ? " is-scrolled" : ""}`}>
        <Wordmark />
        <nav aria-label={t.navPrimary}>
          <a href="#projects">{t.navProjects}</a>
          <a href="#stream">{t.navStream}</a>
          <a href="#about">{t.navAbout}</a>
          <a href="#contact">{t.navContact}</a>
        </nav>
        <div className="vx-header-meta">
          <LanguageSwitch />
          <span className="vx-status-pill">
            <PulseDot />
            Gilian / Voxxai
          </span>
          <button
            type="button"
            className="vx-chip"
            aria-pressed={!motionOn}
            onClick={() => setMotionOn((value) => !value)}
          >
            {motionOn ? t.pauseMotion : t.playMotion}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="vx-hero" id="top" aria-labelledby="intro-title">
          <div className="vx-shell vx-hero-grid">
            <Reveal className="vx-hero-copy">
              <p className="vx-kicker">{t.heroKicker}</p>
              <h1 id="intro-title">
                <ScrambleText text={t.heroTitle} />
              </h1>
              <p className="vx-lead">{t.heroLead}</p>
              <div className="vx-actions">
                <MagneticLink href="#projects" className="vx-btn vx-btn-primary">
                  {t.ctaProjects} <ArrowDownRight size={18} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href={twitchUrl} className="vx-btn" external>
                  {t.ctaTwitch} <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href={`mailto:${contactEmail}`} className="vx-btn">
                  {t.ctaContact} <ArrowUpRight size={16} aria-hidden="true" />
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
                  <span className="vx-portrait-tag">{t.portraitTag}</span>
                </div>
              </BeamBorder>
            </TiltHero>
          </div>
        </section>

        <section className="vx-section" id="projects" aria-labelledby="projects-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker">{t.projectsKicker}</p>
                <h2 id="projects-title">{t.projectsTitle}</h2>
              </div>
              <p>{t.projectsLead}</p>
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
                      <p className="vx-card-kicker">{project.kicker}</p>
                      <h3 id={`${project.id}-title`}>{project.title}</h3>
                      <p>{project.summary}</p>
                      <ul className="vx-tags">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <span className="vx-open-hint">{t.inspect}</span>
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
                    <p className="vx-kicker">{detail.kicker}</p>
                    <h2 id="project-dialog-title">{detail.title}</h2>
                    <p className="vx-lead">{detail.description}</p>
                    <p className="vx-note">{detail.note}</p>
                    <ul className="vx-tags">
                      {detail.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {detail.href ? (
                      <a className="vx-btn" href={detail.href} target="_blank" rel="noreferrer">
                        {detail.hrefLabel} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="vx-private">{t.privateBadge}</p>
                    )}
                  </motion.div>
                ) : null}
              </dialog>
            </LayoutGroup>
          </div>
        </section>

        <section className="vx-section" id="stream" aria-labelledby="stream-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker">{t.streamKicker}</p>
                <h2 id="stream-title">{t.streamTitle}</h2>
              </div>
              <p>{t.streamLead}</p>
            </Reveal>
            <div className="vx-stream-grid">
              <SpotlightCard className="vx-stream-card" labelledBy="twitch-card-title">
                <p className="vx-card-kicker">voxxaii</p>
                <h3 id="twitch-card-title">{t.twitchCardTitle}</h3>
                <p>{t.twitchCardLead}</p>
                <MagneticLink href={twitchUrl} className="vx-btn vx-btn-primary" external>
                  {t.watchTwitch} <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticLink>
              </SpotlightCard>
              <SpotlightCard className="vx-stream-card" labelledBy="schedule-title">
                <p className="vx-card-kicker">{t.scheduleDays}</p>
                <h3 id="schedule-title">{t.scheduleTitle}</h3>
                <ul className="vx-schedule">
                  {t.days.map((item) => (
                    <li key={item.day}>
                      <span>{item.day}</span>
                      <strong>{item.time}</strong>
                    </li>
                  ))}
                </ul>
                <p className="vx-note">{t.scheduleNote}</p>
              </SpotlightCard>
            </div>
            <div className="vx-socials vx-socials-wide">
              <p className="vx-card-kicker">{t.socialsTitle}</p>
              {socials.map((item) => (
                <MagneticLink key={item.id} href={item.href} className="vx-social" external>
                  {item.id === "github" ? <Github size={16} aria-hidden="true" /> : null}
                  {item.label}
                </MagneticLink>
              ))}
            </div>
          </div>
        </section>

        <section className="vx-section" id="offclock" aria-labelledby="offclock-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker">{t.offKicker}</p>
                <h2 id="offclock-title">{t.offTitle}</h2>
              </div>
              <p>{t.offLead}</p>
            </Reveal>
            <div className="vx-offclock">
              <article className="vx-off-card">
                <Image src="/uriel-reference.webp" alt={t.urielAlt} fill sizes="(max-width:980px) 100vw, 33vw" />
                <div>
                  <h3>{t.urielTitle}</h3>
                  <p>{t.urielLead}</p>
                  <p className="vx-note">{t.urielNote}</p>
                </div>
              </article>
              <article className="vx-off-card">
                <Image src="/jinx-arcane.webp" alt={t.jinxAlt} fill sizes="(max-width:980px) 100vw, 33vw" />
                <div>
                  <h3>{t.jinxTitle}</h3>
                  <p>{t.jinxLead}</p>
                  <p className="vx-note">{t.jinxNote}</p>
                </div>
              </article>
              <article className="vx-off-card">
                <Image src="/gpf-live.webp" alt={t.musicAlt} fill sizes="(max-width:980px) 100vw, 33vw" />
                <div>
                  <h3>{t.musicTitle}</h3>
                  <p>{t.musicLead}</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="vx-section" id="about" aria-labelledby="about-title">
          <div className="vx-shell vx-about-grid">
            <Reveal>
              <p className="vx-kicker">{t.aboutKicker}</p>
              <h2 id="about-title">{t.aboutTitle}</h2>
              <p className="vx-lead">{t.aboutLead}</p>
              <p className="vx-muted">{t.aboutFocus}</p>
              <p className="vx-card-kicker vx-stack-label">{t.stackTitle}</p>
              <ul className="vx-tags">
                {t.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <SpotlightCard labelledBy="contact-title">
              <div id="contact">
                <p className="vx-card-kicker">{t.navContact}</p>
                <h3 id="contact-title">{t.contactTitle}</h3>
                <p>{t.contactLead}</p>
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
                    {copied ? t.copied : t.copyEmail}
                  </MagneticButton>
                </div>
                <div className="vx-socials">
                  <MagneticLink href="https://github.com/voxxai" className="vx-social" external>
                    <Github size={16} aria-hidden="true" />
                    {t.github}
                  </MagneticLink>
                  <a className="vx-social" href={`mailto:${contactEmail}`}>
                    <Mail size={16} aria-hidden="true" />
                    {contactEmail}
                  </a>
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
            {t.privacy}
          </a>
          <a href="#top">{t.backTop}</a>
        </div>
      </footer>

      <MagnifyDock
        items={t.sections.map((section) => ({ id: section.id, label: section.label, href: `#${section.id}` }))}
        active={active}
        label={t.dockLabel}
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
