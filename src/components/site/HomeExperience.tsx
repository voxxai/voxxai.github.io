"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Copy, Github, Mail } from "lucide-react";
import { projects } from "@/data/projects";
import { skillsByCategory } from "@/data/skills";
import { sections, workFilterLabel, workFilters, type WorkFilter } from "@/data/sections";
import { contactEmail, socials } from "@/data/socials";
import { Soundtrack } from "@/components/Soundtrack";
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
  Segmented,
  ShinyText,
  SpotlightCard,
  TiltHero,
} from "@/components/site/primitives";

type ProjectDetail = {
  id: string;
  kicker: string;
  title: string;
  description: string;
  note: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

const featuredProject: ProjectDetail = {
  id: "voxxai-bot",
  kicker: "Personal project / Self-hosted",
  title: "voxxai-bot",
  description:
    "voxxai-bot is the Discord and Twitch bot I run for my stream. It manages Voxxai's Castle. It runs on a Raspberry Pi 5 at home, in Docker, with PostgreSQL, on Linux. The Pi also hosts a dashboard and a Cloudflare Tunnel.",
  note: "The bot manages the server. I still have to show up for the stream.",
  tags: ["Docker", "PostgreSQL", "Linux", "Discord", "Twitch", "Raspberry Pi 5"],
};

const archiveProjects: ProjectDetail[] = projects.map((project) => ({
  id: project.name,
  kicker: `Archived school project / ${project.language}`,
  title: project.displayName,
  description: project.description,
  note: project.note,
  tags: [project.language, "Archived"],
  href: project.html_url,
  hrefLabel: "Source",
}));

function Wordmark() {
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
        aria-label="Voxxai, back to top"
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
        {found ? "Yep. Still the same logo." : ""}
      </span>
    </div>
  );
}

export function HomeExperience({ year }: { year: number }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<(typeof sections)[number]["id"]>("top");
  const [scrolled, setScrolled] = useState(false);
  const [motionOn, setMotionOn] = useState(true);
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [detail, setDetail] = useState<ProjectDetail | null>(null);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleProjects = [
    ...(filter === "archive" ? [] : [featuredProject]),
    ...(filter === "featured" ? [] : archiveProjects),
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id;
        if (id && sections.some((section) => section.id === id)) {
          setActive(id as (typeof sections)[number]["id"]);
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
    <div className={`vx-site${motionOn ? "" : " is-still"}`}>
      <div className="vx-aurora" aria-hidden="true" />
      <EmberField enabled={motionOn} />
      <ClickSparks enabled={motionOn} />

      <a className="vx-skip" href="#work">
        Skip to projects
      </a>

      <header className={`vx-header${scrolled ? " is-scrolled" : ""}`}>
        <Wordmark />
        <nav aria-label="Quick navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="vx-header-meta">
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
            {motionOn ? "Pause motion" : "Play motion"}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="vx-hero" id="top" aria-labelledby="intro-title">
          <div className="vx-shell vx-hero-grid">
            <Reveal className="vx-hero-copy">
              <p className="vx-kicker">01 / Gilian. Online as Voxxai.</p>
              <h1 id="intro-title">
                Software engineer.
                <span className="vx-hero-alias">
                  Online, it&apos;s <ScrambleText text="Voxxai." />
                </span>
              </h1>
              <p className="vx-lead">
                I build software, run my own bots and spend plenty of time gaming. This is where it all comes together.
              </p>
              <div className="vx-actions">
                <MagneticLink href="#work" className="vx-btn vx-btn-primary">
                  Enter my world <ArrowDownRight size={18} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href="https://github.com/voxxai" className="vx-btn" external>
                  GitHub <ArrowUpRight size={16} aria-hidden="true" />
                </MagneticLink>
              </div>
              <p className="vx-signature">
                Gilian <span>/</span> Voxxai <span>/</span> VOX
              </p>
            </Reveal>

            <TiltHero className="vx-hero-card">
              <BeamBorder>
                <div className="vx-portrait">
                  <Image
                    src="/castle-portrait.webp"
                    alt="Vox, the blond hooded original character I use for Voxxai"
                    fill
                    priority
                    sizes="(max-width:760px) 90vw, 42vw"
                  />
                  <span className="vx-portrait-tag">MY OC / MY ONLINE FACE</span>
                </div>
              </BeamBorder>
            </TiltHero>
          </div>
        </section>

        <section className="vx-section" id="work" aria-labelledby="work-title">
          <div className="vx-shell">
            <Reveal className="vx-section-head">
              <div>
                <p className="vx-kicker">02 / The engineer</p>
                <h2 id="work-title">Things I build.</h2>
              </div>
              <p>Backends, authentication, automation. And projects I can use myself.</p>
            </Reveal>

            <Segmented
              value={filter}
              options={workFilters}
              onChange={setFilter}
              layoutId="work-pill"
              label="Filter projects"
              labelFor={workFilterLabel}
            />

            <LayoutGroup>
              <div className="vx-bento">
                <AnimatePresence mode="popLayout">
                  {visibleProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      layout={!reduce}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 8 }}
                      className={project.id === "voxxai-bot" ? "vx-bento-feature" : undefined}
                    >
                      <SpotlightCard labelledBy={`${project.id}-title`}>
                        <motion.button
                          type="button"
                          className="vx-project-hit"
                          layoutId={`project-${project.id}`}
                          onClick={() => setDetail(project)}
                        >
                          <p className="vx-card-kicker">{project.kicker}</p>
                          <h3 id={`${project.id}-title`}>{project.title}</h3>
                          <p>{project.description}</p>
                          <ul className="vx-tags">
                            {project.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>
                          <span className="vx-open-hint">Inspect project</span>
                        </motion.button>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <dialog
                ref={dialogRef}
                className="vx-dialog"
                aria-labelledby="project-dialog-title"
                onClose={() => setDetail(null)}
              >
                {detail ? (
                  <motion.div
                    className="vx-dialog-panel"
                    layoutId={reduce ? undefined : `project-${detail.id}`}
                    transition={reduce ? { duration: 0 } : SPRING}
                  >
                    <form method="dialog">
                      <button type="submit" className="vx-dialog-close" aria-label="Close project details" autoFocus>
                        Close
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
                      <p className="vx-private">Self-hosted / Private</p>
                    )}
                  </motion.div>
                ) : null}
              </dialog>
            </LayoutGroup>

            {filter !== "archive" ? (
              <SpotlightCard className="vx-bot-panel" labelledBy="bot-visual-title">
                <div className="vx-bot-top">
                  <span>Voxxai&apos;s Castle</span>
                  <span>Pi 5</span>
                </div>
                <h3 id="bot-visual-title">voxxai-bot</h3>
                <ul className="vx-bot-lanes">
                  <li>Discord</li>
                  <li>Twitch</li>
                  <li>Tunnel</li>
                </ul>
                <p className="vx-bot-word">CASTLE</p>
                <p className="vx-note">HOME</p>
              </SpotlightCard>
            ) : null}

            <Reveal className="vx-toolkit">
              <h3>My toolkit</h3>
              <p>My usual tools: Next.js, TypeScript, Laravel, APIs, PostgreSQL, Docker, Linux and Git. I&apos;m also learning Rust.</p>
              <div className="vx-skill-grid">
                {skillsByCategory.map((group) => (
                  <div key={group.category}>
                    <p className="vx-card-kicker">{group.category}</p>
                    <ul className="vx-tags">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="vx-scene" id="warframe" aria-labelledby="uriel-title">
          <div className="vx-scene-image">
            <Image src="/uriel-reference.webp" alt="Uriel standing in a fiery orange Warframe scene" fill sizes="100vw" />
          </div>
          <div className="vx-scene-shade" aria-hidden="true" />
          <div className="vx-shell vx-scene-copy">
            <Reveal>
              <p className="vx-kicker">03 / Warframe</p>
              <h2 id="uriel-title">URIEL.</h2>
              <p className="vx-scene-sub">My main.</p>
              <p className="vx-lead">
                Warframe is one of the games I keep coming back to. Uriel is my go-to. CoD, Minecraft and plenty of other
                games get time too.
              </p>
              <ul className="vx-tags">
                <li>Warframe</li>
                <li>Uriel main</li>
                <li>PC &amp; consoles</li>
              </ul>
              <p className="vx-note">Uriel / Warframe · Reference image, not my own Fashionframe.</p>
            </Reveal>
          </div>
        </section>

        <section className="vx-scene vx-scene-jinx" id="jinx" aria-labelledby="jinx-title">
          <div className="vx-scene-image vx-jinx-image">
            <Image src="/jinx-arcane.webp" alt="Jinx from Arcane, wearing a hood" fill sizes="(max-width:760px) 100vw, 55vw" />
          </div>
          <div className="vx-scene-shade" aria-hidden="true" />
          <div className="vx-shell vx-scene-copy">
            <Reveal>
              <p className="vx-kicker">04 / Jinx. Arcane.</p>
              <h2 id="jinx-title">JINX.</h2>
              <p className="vx-scene-sub">The favourite.</p>
              <p className="vx-lead">Jinx is my favourite character. That mix of colour, rough edges and chaos has a place here too.</p>
              <p className="vx-personal">
                Vox is my own character.
                <br />
                Jinx is the favourite.
              </p>
              <p className="vx-note">Jinx / Arcane · Character artwork.</p>
            </Reveal>
          </div>
        </section>

        <section className="vx-section vx-section-sound" id="soundtrack" aria-labelledby="soundtrack-title">
          <Soundtrack />
        </section>

        <section className="vx-section" id="about" aria-labelledby="about-title">
          <div className="vx-shell vx-about-grid">
            <Reveal>
              <p className="vx-kicker">06 / Behind Voxxai</p>
              <h2 id="about-title">Still Gilian.</h2>
              <p className="vx-lead">
                I graduated in Computer Science at Hogeschool Rotterdam in 2026. I now work as a software engineer at Spaux.
              </p>
              <p className="vx-muted">
                I like understanding what happens behind an interface: where the data goes, how a login works, and how the
                systems connect.
              </p>
              <p className="vx-signature">
                Gilian <span>/</span> Voxxai
              </p>
            </Reveal>
            <div className="vx-about-side">
              <SpotlightCard labelledBy="pi-title">
                <p className="vx-card-kicker">At home / Raspberry Pi 5</p>
                <h3 id="pi-title">The bots live here.</h3>
                <p>
                  My Pi runs my Discord and Twitch bots with Docker and Linux. They&apos;re part of my own stream setup. I
                  stream as Voxxai; the character, the projects and the stream all belong here.
                </p>
              </SpotlightCard>
              <SpotlightCard labelledBy="contact-title">
                <div id="contact">
                  <p className="vx-card-kicker">Get in touch</p>
                  <h3 id="contact-title">Want to talk?</h3>
                  <p>About a project, something I&apos;ve built, or your own setup. Send me a message.</p>
                  <div className="vx-contact-row">
                    <a className="vx-email" href={`mailto:${contactEmail}`}>
                      {contactEmail} <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                    <MagneticButton className="vx-btn" onClick={copyEmail} label={copied ? "Email copied" : "Copy email"}>
                      <Copy size={16} aria-hidden="true" />
                      {copied ? "Copied" : "Copy"}
                    </MagneticButton>
                  </div>
                  <div className="vx-socials">
                    {socials.map((item) => (
                      <MagneticLink key={item.id} href={item.href} className="vx-social" external>
                        {item.id === "github" ? <Github size={16} aria-hidden="true" /> : null}
                        {item.label}
                      </MagneticLink>
                    ))}
                    <a className="vx-social" href={`mailto:${contactEmail}`}>
                      <Mail size={16} aria-hidden="true" />
                      Email
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>
      </main>

      <footer className="vx-footer">
        <div className="vx-shell">
          <span>© {year} Voxxai / VOX</span>
          <a href="/privacy.html" lang="nl">
            Privacy &amp; cookies
          </a>
          <a href="#top">Back to the beginning ↑</a>
        </div>
      </footer>

      <MagnifyDock items={sections.map((section) => ({ id: section.id, label: section.label, href: `#${section.id}` }))} active={active} />
    </div>
  );
}
