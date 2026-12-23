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
  infraGroup: string;
  infraColTriggers: string;
  infraColLocal: string;
  infraPrompt: string;
  infraReplayHint: string;
  infraClear: string;
  infraNodeHint: string;
  infraScenarioGroup: string;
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
  timeline: { title: string; roles: string[] }[];
  infraNodes: { id: string; title: string; sub: string; role: string }[];
  infraScenarios: { id: "twitchSub" | "discord" | "wol" | "overlay"; label: string; trace: string[] }[];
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
    infraTitle: "Architecture playground.",
    infraLead: "A conceptual map of how Twitch, Discord, the home server, and the stream setup work together.",
    infraGroup: "Raspberry Pi 5 · Docker",
    infraColTriggers: "Triggers",
    infraColLocal: "Stream setup",
    infraPrompt: "Click an action to simulate.",
    infraReplayHint: "Click another action to switch the flow.",
    infraClear: "Clear",
    infraNodeHint: "Hover or select a node for its role.",
    infraScenarioGroup: "Architecture scenarios",
    aboutKicker: "04 / About",
    aboutTitle: "Still Gilian.",
    aboutLead: "Computer Science graduate, Hogeschool Rotterdam, 2026. I now work as a software engineer at Spaux.",
    pillarsTitle: "Focus",
    timelineTitle: "Experience & Education",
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
      {
        title: "Spaux",
        roles: [
          "Software Engineer · Sep 2026 – Present",
          "Development Intern · Feb 2026 – Jul 2026",
        ],
      },
      { title: "TWD", roles: ["Software Engineering Intern · Sep 2024 – Jan 2025"] },
      { title: "Hogeschool Rotterdam", roles: ["BSc Computer Science · 2021 – 2026 · Grade 8"] },
    ],
    infraNodes: [
      { id: "twitch", title: "Twitch", sub: "EventSub", role: "Twitch sends live channel events into the home server." },
      { id: "discord", title: "Discord", sub: "Slash commands", role: "Discord sends slash commands to the Discord bot." },
      { id: "remote", title: "Remote / Phone", sub: "via Tailscale", role: "A phone or remote device reaches the home server over Tailscale." },
      { id: "twitchBot", title: "Twitch Bot", sub: "Channel events", role: "The Twitch bot handles channel events and hands them on." },
      { id: "discordBot", title: "Discord Bot", sub: "Command replies", role: "The Discord bot reads a command, checks stored data, and replies." },
      { id: "dashboard", title: "Dashboard & SSE", sub: "Live updates", role: "The dashboard pushes live updates to the stream overlays." },
      { id: "postgres", title: "PostgreSQL", sub: "Stored state", role: "PostgreSQL stores the state the bots and dashboard use." },
      { id: "tailscale", title: "Tailscale & WoL Relay", sub: "Private access", role: "The relay accepts private remote actions and can wake the stream PC." },
      { id: "overlays", title: "Stream Overlays", sub: "Live browser sources", role: "Stream overlays receive live updates and feed OBS." },
      { id: "obs", title: "OBS Studio", sub: "Scenes & alerts", role: "OBS shows the stream overlays and live alerts." },
      { id: "streamPc", title: "Stream PC", sub: "Wake-on-LAN target", role: "The stream PC runs OBS and is the Wake-on-LAN target." },
    ],
    infraScenarios: [
      { id: "twitchSub", label: "Twitch Sub", trace: ["Twitch EventSub", "PostgreSQL persist", "SSE push", "Stream Overlays", "OBS alert"] },
      { id: "discord", label: "Discord Command", trace: ["Discord command", "Discord Bot", "PostgreSQL query", "Discord reply"] },
      { id: "wol", label: "Wake PC (WoL)", trace: ["Remote / Phone", "Stream PC wake"] },
      { id: "overlay", label: "Overlay Trigger", trace: ["Remote / Phone", "Tailscale relay", "Dashboard & SSE", "Stream Overlays", "OBS Studio"] },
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
    infraTitle: "Architectuur-playground.",
    infraLead: "Een conceptuele kaart van hoe Twitch, Discord, de thuisserver en de streamsetup samenwerken.",
    infraGroup: "Raspberry Pi 5 · Docker",
    infraColTriggers: "Triggers",
    infraColLocal: "Streamsetup",
    infraPrompt: "Klik op een actie om te simuleren.",
    infraReplayHint: "Klik op een andere actie om de flow te wisselen.",
    infraClear: "Wissen",
    infraNodeHint: "Wijs een node aan of selecteer die voor de rol.",
    infraScenarioGroup: "Architectuurscenario's",
    aboutKicker: "04 / Over",
    aboutTitle: "Nog steeds Gilian.",
    aboutLead: "Afgestudeerd in Computer Science aan Hogeschool Rotterdam in 2026. Ik werk nu als software engineer bij Spaux.",
    pillarsTitle: "Focus",
    timelineTitle: "Ervaring & opleiding",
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
      {
        title: "Spaux",
        roles: [
          "Software Engineer · sep. 2026 – heden",
          "Stagiair Development · feb. 2026 – jul. 2026",
        ],
      },
      { title: "TWD", roles: ["Stagiair Software Engineering · sep. 2024 – jan. 2025"] },
      { title: "Hogeschool Rotterdam", roles: ["HBO Bachelor Informatica · 2021 – 2026 · Cijfer 8"] },
    ],
    infraNodes: [
      { id: "twitch", title: "Twitch", sub: "EventSub", role: "Twitch stuurt live kanaalevents naar de thuisserver." },
      { id: "discord", title: "Discord", sub: "Slash commands", role: "Discord stuurt slash commands naar de Discord-bot." },
      { id: "remote", title: "Remote / Phone", sub: "via Tailscale", role: "Een telefoon of remote apparaat bereikt de thuisserver via Tailscale." },
      { id: "twitchBot", title: "Twitch Bot", sub: "Kanaalevents", role: "De Twitch-bot verwerkt kanaalevents en geeft ze door." },
      { id: "discordBot", title: "Discord Bot", sub: "Commando-antwoorden", role: "De Discord-bot leest een commando, checkt opgeslagen data en antwoordt." },
      { id: "dashboard", title: "Dashboard & SSE", sub: "Live updates", role: "Het dashboard stuurt live updates naar de streamoverlays." },
      { id: "postgres", title: "PostgreSQL", sub: "Opgeslagen state", role: "PostgreSQL bewaart de state die bots en dashboard gebruiken." },
      { id: "tailscale", title: "Tailscale & WoL Relay", sub: "Privétoegang", role: "De relay neemt privé remote acties aan en kan de stream-pc wekken." },
      { id: "overlays", title: "Stream Overlays", sub: "Live browserbronnen", role: "Streamoverlays ontvangen live updates en gaan naar OBS." },
      { id: "obs", title: "OBS Studio", sub: "Scenes & alerts", role: "OBS toont de streamoverlays en live alerts." },
      { id: "streamPc", title: "Stream PC", sub: "Wake-on-LAN-doel", role: "De stream-pc draait OBS en is het Wake-on-LAN-doel." },
    ],
    infraScenarios: [
      { id: "twitchSub", label: "Twitch Sub", trace: ["Twitch EventSub", "PostgreSQL opslaan", "SSE-push", "Stream Overlays", "OBS-alert"] },
      { id: "discord", label: "Discord-commando", trace: ["Discord-commando", "Discord Bot", "PostgreSQL-query", "Discord-antwoord"] },
      { id: "wol", label: "PC wakker maken (WoL)", trace: ["Remote / Phone", "Stream-pc wakker"] },
      { id: "overlay", label: "Overlay aansturen", trace: ["Remote / Phone", "Tailscale-relay", "Dashboard & SSE", "Stream Overlays", "OBS Studio"] },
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
