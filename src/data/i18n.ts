export const locales = ["en", "nl"] as const;
export type Locale = (typeof locales)[number];

export const LANG_STORAGE_KEY = "voxxai-lang";

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "nl";
}

export function detectBrowserLocale(language: string): Locale {
  return language.toLowerCase().startsWith("nl") ? "nl" : "en";
}

type Copy = {
  skip: string;
  navContact: string;
  pauseMotion: string;
  playMotion: string;
  langGroup: string;
  wordmark: string;
  easterEgg: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  ctaProjects: string;
  ctaAbout: string;
  ctaGithub: string;
  portraitAlt: string;
  portraitTag: string;
  projectsKicker: string;
  projectsTitle: string;
  projectsLead: string;
  inspect: string;
  closeProject: string;
  privateBadge: string;
  infraKicker: string;
  infraTitle: string;
  infraLead: string;
  infraHost: string;
  infraHint: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  pillarsTitle: string;
  timelineTitle: string;
  stackTitle: string;
  contactTitle: string;
  contactLead: string;
  copyEmail: string;
  copied: string;
  emailCopied: string;
  socialsTitle: string;
  privacy: string;
  backTop: string;
  dockLabel: string;
  footerMark: string;
  stack: string[];
  pillars: { title: string; lead: string }[];
  timeline: { title: string; meta: string }[];
  infraLayers: {
    id: string;
    kicker: string;
    title: string;
    lead: string;
    items: string[];
  }[];
  projects: {
    id: string;
    kicker: string;
    title: string;
    summary: string;
    description: string;
    note: string;
    highlights: string[];
    tags: string[];
    href?: string;
    hrefLabel?: string;
  }[];
  sections: { id: string; label: string }[];
};

export const copy: Record<Locale, Copy> = {
  en: {
    skip: "Skip to projects",
    navContact: "Contact",
    pauseMotion: "Pause motion",
    playMotion: "Play motion",
    langGroup: "Language",
    wordmark: "Voxxai, back to top",
    easterEgg: "Yep. Still the same logo.",
    heroKicker: "01 / Home",
    heroTitle: "Software Engineer",
    heroLead: "I build backends, auth flows, and self-hosted Linux infrastructure. I also stream online as Voxxai.",
    ctaProjects: "Projects",
    ctaAbout: "Contact",
    ctaGithub: "GitHub",
    portraitAlt: "Vox, the blond hooded original character I use for Voxxai",
    portraitTag: "MY OC / MY ONLINE FACE",
    projectsKicker: "02 / Projects",
    projectsTitle: "What I run and build.",
    projectsLead: "Self-hosted bots, stream overlays, and the public link hub. Open a card for the architecture.",
    inspect: "Inspect project",
    closeProject: "Close project details",
    privateBadge: "Private / self-hosted",
    infraKicker: "03 / Infra",
    infraTitle: "Self-hosted architecture.",
    infraLead: "The home production server behind the bots, dashboard, and public endpoints.",
    infraHost: "voxxai-srv-01 · Raspberry Pi 5",
    infraHint: "Hover or select a layer to follow the path.",
    aboutKicker: "04 / About",
    aboutTitle: "Still Gilian.",
    aboutLead: "Computer Science graduate, Hogeschool Rotterdam, 2026. I now work as a software engineer at Spaux.",
    pillarsTitle: "Focus",
    timelineTitle: "Experience",
    stackTitle: "Stack",
    contactTitle: "Want to talk?",
    contactLead: "About a project, something I've built, or your own setup. Send me a message.",
    copyEmail: "Copy email",
    copied: "Copied",
    emailCopied: "Email copied",
    socialsTitle: "Socials",
    privacy: "Privacy & cookies",
    backTop: "Back to the beginning",
    dockLabel: "Section navigation",
    footerMark: "Voxxai / VOX",
    stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Docker", "Linux", "Git", "Rust"],
    pillars: [
      { title: "Backend & APIs", lead: "Services, data flows, and the APIs that keep the bots and dashboard in sync." },
      { title: "Auth & Security", lead: "Access control, private admin paths, and checks before anything ships." },
      { title: "Linux & Docker Infra", lead: "Containers, tunnels, and the Pi that runs the production stack." },
    ],
    timeline: [
      { title: "Spaux", meta: "Software Engineer · Present" },
      { title: "Hogeschool Rotterdam", meta: "BSc Computer Science · 2026" },
    ],
    infraLayers: [
      {
        id: "edge",
        kicker: "Edge & access",
        title: "Cloudflare Tunnel and Tailscale",
        lead: "Public traffic enters through a Cloudflare Tunnel. Private SSH and mesh access stay on Tailscale.",
        items: ["Cloudflare Tunnel", "Tailscale"],
      },
      {
        id: "runtime",
        kicker: "Runtime",
        title: "Six Docker containers",
        lead: "The Pi runs the bot, dashboard, database, mesh, and relay as separate containers.",
        items: ["voxxai-bot", "voxxai-twitch-bot", "voxxai-dashboard", "voxxai-postgres", "voxxai-tailscale", "voxxai-wolow-relay"],
      },
      {
        id: "data",
        kicker: "Data & realtime",
        title: "PostgreSQL, SSE, EventSub",
        lead: "State lives in PostgreSQL. The dashboard listens over SSE. Twitch events arrive through EventSub.",
        items: ["PostgreSQL", "SSE", "Twitch EventSub"],
      },
      {
        id: "delivery",
        kicker: "Delivery",
        title: "CI, Snyk, and Pi deploy",
        lead: "GitHub Actions runs the checks, Snyk covers security, and a passing build deploys to the Pi.",
        items: ["GitHub Actions CI", "Snyk security checks", "Automated Pi deploy"],
      },
    ],
    projects: [
      {
        id: "voxxai-bot",
        kicker: "Self-hosted / Private",
        title: "voxxai-bot & Pi 5 stack",
        summary: "Discord and Twitch automation on a Raspberry Pi 5, with Docker, PostgreSQL, and Linux.",
        description:
          "voxxai-bot is the self-hosted Discord and Twitch stack on a Raspberry Pi 5. Docker keeps the services apart, PostgreSQL stores state, and Linux runs the host.",
        note: "The source stays private.",
        highlights: [
          "The dashboard frontend is modular and receives live Server-Sent Events instead of 3-second polling.",
          "Twitch EventSub replaced Helix polling for channel points.",
          "Moderation is controlled per rule.",
          "Discord and Twitch run as separate processes.",
        ],
        tags: ["Raspberry Pi 5", "Docker", "PostgreSQL", "SSE", "EventSub", "Linux"],
      },
      {
        id: "overlays-linktree",
        kicker: "Public link hub",
        title: "Voxxai Overlays & Linktree",
        summary: "Custom real-time browser overlays for OBS, plus the Next.js Linktree web app.",
        description:
          "The overlays are custom real-time browser sources for OBS. The public link hub is a Next.js app at linktree.voxxai.dev.",
        note: "The overlay source stays private. The link page is public.",
        highlights: [
          "OBS loads the overlays as browser sources.",
          "The Linktree app is the public Next.js page for portfolio, Twitch, GitHub, and socials.",
        ],
        tags: ["OBS", "Overlays", "Next.js", "Linktree"],
        href: "https://linktree.voxxai.dev",
        hrefLabel: "Open Linktree",
      },
    ],
    sections: [
      { id: "top", label: "Home" },
      { id: "projects", label: "Projects" },
      { id: "infra", label: "Infra" },
      { id: "about", label: "About" },
    ],
  },
  nl: {
    skip: "Ga naar projecten",
    navContact: "Contact",
    pauseMotion: "Pauzeer beweging",
    playMotion: "Speel beweging",
    langGroup: "Taal",
    wordmark: "Voxxai, terug naar boven",
    easterEgg: "Ja. Nog steeds hetzelfde logo.",
    heroKicker: "01 / Home",
    heroTitle: "Software Engineer",
    heroLead: "Ik bouw backends, auth-flows en self-hosted Linux-infrastructuur. Online stream ik ook als Voxxai.",
    ctaProjects: "Projecten",
    ctaAbout: "Contact",
    ctaGithub: "GitHub",
    portraitAlt: "Vox, het blonde original character met capuchon dat ik gebruik voor Voxxai",
    portraitTag: "MIJN OC / MIJN ONLINE GEZICHT",
    projectsKicker: "02 / Projecten",
    projectsTitle: "Wat ik draai en bouw.",
    projectsLead: "Self-hosted bots, streamoverlays en de publieke linkhub. Open een kaart voor de architectuur.",
    inspect: "Bekijk project",
    closeProject: "Projectdetails sluiten",
    privateBadge: "Privé / self-hosted",
    infraKicker: "03 / Infra",
    infraTitle: "Self-hosted architectuur.",
    infraLead: "De productie-server thuis achter de bots, het dashboard en de publieke endpoints.",
    infraHost: "voxxai-srv-01 · Raspberry Pi 5",
    infraHint: "Wijs een laag aan of selecteer die om het pad te volgen.",
    aboutKicker: "04 / Over",
    aboutTitle: "Nog steeds Gilian.",
    aboutLead: "Afgestudeerd in Computer Science aan Hogeschool Rotterdam in 2026. Ik werk nu als software engineer bij Spaux.",
    pillarsTitle: "Focus",
    timelineTitle: "Ervaring",
    stackTitle: "Stack",
    contactTitle: "Zin om te praten?",
    contactLead: "Over een project, iets wat ik heb gebouwd, of je eigen setup. Stuur me een bericht.",
    copyEmail: "Kopieer e-mail",
    copied: "Gekopieerd",
    emailCopied: "E-mail gekopieerd",
    socialsTitle: "Socials",
    privacy: "Privacy & cookies",
    backTop: "Terug naar het begin",
    dockLabel: "Sectienavigatie",
    footerMark: "Voxxai / VOX",
    stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Docker", "Linux", "Git", "Rust"],
    pillars: [
      { title: "Backend & APIs", lead: "Services, datastromen en de API’s die bots en dashboard gelijk houden." },
      { title: "Auth & Security", lead: "Toegang, privé admin-paden en checks voordat iets live gaat." },
      { title: "Linux & Docker Infra", lead: "Containers, tunnels en de Pi waarop de productiestack draait." },
    ],
    timeline: [
      { title: "Spaux", meta: "Software Engineer · Heden" },
      { title: "Hogeschool Rotterdam", meta: "BSc Computer Science · 2026" },
    ],
    infraLayers: [
      {
        id: "edge",
        kicker: "Edge & toegang",
        title: "Cloudflare Tunnel en Tailscale",
        lead: "Publiek verkeer komt binnen via een Cloudflare Tunnel. Privé SSH en mesh blijven op Tailscale.",
        items: ["Cloudflare Tunnel", "Tailscale"],
      },
      {
        id: "runtime",
        kicker: "Runtime",
        title: "Zes Docker-containers",
        lead: "De Pi draait bot, dashboard, database, mesh en relay als aparte containers.",
        items: ["voxxai-bot", "voxxai-twitch-bot", "voxxai-dashboard", "voxxai-postgres", "voxxai-tailscale", "voxxai-wolow-relay"],
      },
      {
        id: "data",
        kicker: "Data & realtime",
        title: "PostgreSQL, SSE, EventSub",
        lead: "State staat in PostgreSQL. Het dashboard luistert via SSE. Twitch-events komen binnen via EventSub.",
        items: ["PostgreSQL", "SSE", "Twitch EventSub"],
      },
      {
        id: "delivery",
        kicker: "Delivery",
        title: "CI, Snyk en Pi-deploy",
        lead: "GitHub Actions draait de checks, Snyk dekt security, en een geslaagde build gaat naar de Pi.",
        items: ["GitHub Actions CI", "Snyk-securitychecks", "Automatische Pi-deploy"],
      },
    ],
    projects: [
      {
        id: "voxxai-bot",
        kicker: "Self-hosted / Privé",
        title: "voxxai-bot & Pi 5-stack",
        summary: "Discord- en Twitch-automatisering op een Raspberry Pi 5, met Docker, PostgreSQL en Linux.",
        description:
          "voxxai-bot is de self-hosted Discord- en Twitch-stack op een Raspberry Pi 5. Docker houdt de services gescheiden, PostgreSQL bewaart state, en Linux draait de host.",
        note: "De bron blijft privé.",
        highlights: [
          "De dashboard-frontend is modulair en krijgt live Server-Sent Events in plaats van polling elke 3 seconden.",
          "Twitch EventSub verving Helix-polling voor channel points.",
          "Moderatie wordt per regel ingesteld.",
          "Discord en Twitch draaien als aparte processen.",
        ],
        tags: ["Raspberry Pi 5", "Docker", "PostgreSQL", "SSE", "EventSub", "Linux"],
      },
      {
        id: "overlays-linktree",
        kicker: "Publieke linkhub",
        title: "Voxxai Overlays & Linktree",
        summary: "Eigen realtime browseroverlays voor OBS, plus de Next.js Linktree-webapp.",
        description:
          "De overlays zijn eigen realtime browserbronnen voor OBS. De publieke linkhub is een Next.js-app op linktree.voxxai.dev.",
        note: "De overlaybron blijft privé. De linkpagina is publiek.",
        highlights: [
          "OBS laadt de overlays als browserbronnen.",
          "De Linktree-app is de publieke Next.js-pagina voor portfolio, Twitch, GitHub en socials.",
        ],
        tags: ["OBS", "Overlays", "Next.js", "Linktree"],
        href: "https://linktree.voxxai.dev",
        hrefLabel: "Open Linktree",
      },
    ],
    sections: [
      { id: "top", label: "Home" },
      { id: "projects", label: "Projecten" },
      { id: "infra", label: "Infra" },
      { id: "about", label: "Over" },
    ],
  },
};
