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
  navPrimary: string;
  navProjects: string;
  navStream: string;
  navAbout: string;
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
  ctaTwitch: string;
  ctaContact: string;
  portraitAlt: string;
  portraitTag: string;
  projectsKicker: string;
  projectsTitle: string;
  projectsLead: string;
  inspect: string;
  close: string;
  closeProject: string;
  privateBadge: string;
  openLive: string;
  streamKicker: string;
  streamTitle: string;
  streamLead: string;
  twitchCardTitle: string;
  twitchCardLead: string;
  watchTwitch: string;
  scheduleTitle: string;
  scheduleDays: string;
  scheduleNote: string;
  socialsTitle: string;
  offKicker: string;
  offTitle: string;
  offLead: string;
  urielTitle: string;
  urielLead: string;
  urielNote: string;
  urielAlt: string;
  jinxTitle: string;
  jinxLead: string;
  jinxNote: string;
  jinxAlt: string;
  musicTitle: string;
  musicLead: string;
  musicAlt: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutFocus: string;
  stackTitle: string;
  contactTitle: string;
  contactLead: string;
  copyEmail: string;
  copied: string;
  emailCopied: string;
  github: string;
  privacy: string;
  backTop: string;
  dockLabel: string;
  footerMark: string;
  days: { day: string; time: string }[];
  stack: string[];
  projects: {
    id: string;
    kicker: string;
    title: string;
    summary: string;
    description: string;
    note: string;
    tags: string[];
    href?: string;
    hrefLabel?: string;
  }[];
  sections: { id: string; label: string }[];
};

export const copy: Record<Locale, Copy> = {
  en: {
    skip: "Skip to projects",
    navPrimary: "Primary",
    navProjects: "Projects",
    navStream: "Stream",
    navAbout: "About",
    navContact: "Contact",
    pauseMotion: "Pause motion",
    playMotion: "Play motion",
    langGroup: "Language",
    wordmark: "Voxxai, back to top",
    easterEgg: "Yep. Still the same logo.",
    heroKicker: "Gilian / Voxxai",
    heroTitle: "Software Engineer & Twitch Streamer",
    heroLead: "I build software, run my own bots, and stream as Voxxai. This is where the work and the Castle meet.",
    ctaProjects: "Projects",
    ctaTwitch: "Twitch",
    ctaContact: "Contact",
    portraitAlt: "Vox, the blond hooded original character I use for Voxxai",
    portraitTag: "MY OC / MY ONLINE FACE",
    projectsKicker: "02 / Projects",
    projectsTitle: "What I run and build.",
    projectsLead: "Self-hosted bots, stream overlays, and the public link hub. Open a card for the details.",
    inspect: "Inspect project",
    close: "Close",
    closeProject: "Close project details",
    privateBadge: "Private / self-hosted",
    openLive: "Open live page",
    streamKicker: "03 / Stream & socials",
    streamTitle: "Live as voxxaii.",
    streamLead: "The stream, the schedule, and the places to find me.",
    twitchCardTitle: "Twitch",
    twitchCardLead: "I stream as Voxxai on twitch.tv/voxxaii.",
    watchTwitch: "Open Twitch",
    scheduleTitle: "Stream schedule",
    scheduleDays: "4 stream days a week",
    scheduleNote: "Times are guidelines. A stream may start or end earlier or later.",
    socialsTitle: "Socials",
    offKicker: "04 / Off the clock",
    offTitle: "Games, characters, music.",
    offLead: "The interests that sit next to the code and the stream.",
    urielTitle: "Warframe / Uriel",
    urielLead: "Warframe is one of the games I keep coming back to. Uriel is my main. CoD, Minecraft and variety gaming get time too.",
    urielNote: "Uriel / Warframe · Reference image, not my own Fashionframe.",
    urielAlt: "Uriel standing in a fiery Warframe scene",
    jinxTitle: "Arcane / Jinx",
    jinxLead: "Jinx is my favourite character. Vox is my own character. Jinx is the favourite.",
    jinxNote: "Jinx / Arcane · Character artwork.",
    jinxAlt: "Jinx from Arcane, wearing a hood",
    musicTitle: "Hardcore & uptempo",
    musicLead: "Hardcore, frenchcore and uptempo are what I listen to most. GPF is my favourite. Krowdexx, Yoshiko and Deadly Guns are in the rotation too.",
    musicAlt: "GPF on stage in front of a festival crowd",
    aboutKicker: "05 / About & contact",
    aboutTitle: "Still Gilian.",
    aboutLead: "Computer Science graduate, Hogeschool Rotterdam, 2026. I now work as a software engineer at Spaux.",
    aboutFocus: "I focus on backends, authentication, automation, and self-hosted Linux and Docker infrastructure.",
    stackTitle: "Stack",
    contactTitle: "Want to talk?",
    contactLead: "About a project, something I've built, or your own setup. Send me a message.",
    copyEmail: "Copy email",
    copied: "Copied",
    emailCopied: "Email copied",
    github: "GitHub",
    privacy: "Privacy & cookies",
    backTop: "Back to the beginning",
    dockLabel: "Section navigation",
    footerMark: "Voxxai / VOX",
    days: [
      { day: "Monday", time: "20:00 – 22:00" },
      { day: "Thursday", time: "20:00 – 22:00" },
      { day: "Saturday", time: "20:00 – 23:00" },
      { day: "Sunday", time: "13:00 – 16:00" },
    ],
    stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Docker", "Linux", "Git", "Rust"],
    projects: [
      {
        id: "voxxai-bot",
        kicker: "Self-hosted / Private",
        title: "voxxai-bot & Pi 5 stack",
        summary: "Discord and Twitch bots on a Raspberry Pi 5, with Docker, PostgreSQL, a live dashboard, EventSub, Tailscale and a Cloudflare Tunnel.",
        description:
          "voxxai-bot is the self-hosted Discord and Twitch stack I run for the stream. It lives on a Raspberry Pi 5 in Docker with PostgreSQL. The Pi also hosts a real-time SSE dashboard, Twitch EventSub including Kasteelmunt channel points, Tailscale, and a Cloudflare Tunnel.",
        note: "The source stays private. The bot manages the setup. I still have to show up for the stream.",
        tags: ["Raspberry Pi 5", "Docker", "PostgreSQL", "SSE", "EventSub", "Tailscale", "Cloudflare Tunnel"],
      },
      {
        id: "overlays-linktree",
        kicker: "Stream / Public link hub",
        title: "Overlays & Linktree",
        summary: "Custom OBS overlays for Voxxai Castle, plus the personal link page at linktree.voxxai.dev.",
        description:
          "The Castle overlays are custom OBS scenes served from the same self-hosted stack. The public link hub lives at linktree.voxxai.dev and points to the portfolio, Twitch, GitHub and socials.",
        note: "The overlay source stays private. The link page is public.",
        tags: ["OBS", "Overlays", "Linktree", "Voxxai Castle"],
        href: "https://linktree.voxxai.dev",
        hrefLabel: "Open Linktree",
      },
    ],
    sections: [
      { id: "top", label: "Home" },
      { id: "projects", label: "Projects" },
      { id: "stream", label: "Stream" },
      { id: "offclock", label: "Off clock" },
      { id: "about", label: "About" },
    ],
  },
  nl: {
    skip: "Ga naar projecten",
    navPrimary: "Hoofdmenu",
    navProjects: "Projecten",
    navStream: "Stream",
    navAbout: "Over",
    navContact: "Contact",
    pauseMotion: "Pauzeer beweging",
    playMotion: "Speel beweging",
    langGroup: "Taal",
    wordmark: "Voxxai, terug naar boven",
    easterEgg: "Ja. Nog steeds hetzelfde logo.",
    heroKicker: "Gilian / Voxxai",
    heroTitle: "Software Engineer & Twitch-streamer",
    heroLead: "Ik bouw software, draai mijn eigen bots en stream als Voxxai. Hier komen het werk en het Kasteel samen.",
    ctaProjects: "Projecten",
    ctaTwitch: "Twitch",
    ctaContact: "Contact",
    portraitAlt: "Vox, het blonde original character met capuchon dat ik gebruik voor Voxxai",
    portraitTag: "MIJN OC / MIJN ONLINE GEZICHT",
    projectsKicker: "02 / Projecten",
    projectsTitle: "Wat ik draai en bouw.",
    projectsLead: "Self-hosted bots, streamoverlays en de publieke linkhub. Open een kaart voor de details.",
    inspect: "Bekijk project",
    close: "Sluiten",
    closeProject: "Projectdetails sluiten",
    privateBadge: "Privé / self-hosted",
    openLive: "Open live pagina",
    streamKicker: "03 / Stream & socials",
    streamTitle: "Live als voxxaii.",
    streamLead: "De stream, het schema en de plekken waar je me vindt.",
    twitchCardTitle: "Twitch",
    twitchCardLead: "Ik stream als Voxxai op twitch.tv/voxxaii.",
    watchTwitch: "Open Twitch",
    scheduleTitle: "Streamschema",
    scheduleDays: "4 streamdagen per week",
    scheduleNote: "Tijden zijn richtlijnen. Een stream kan eerder of later beginnen of eindigen.",
    socialsTitle: "Socials",
    offKicker: "04 / Buiten het werk",
    offTitle: "Games, personages, muziek.",
    offLead: "De interesses naast de code en de stream.",
    urielTitle: "Warframe / Uriel",
    urielLead: "Warframe is een van de games waar ik steeds naar terugkeer. Uriel is mijn main. CoD, Minecraft en andere games krijgen ook tijd.",
    urielNote: "Uriel / Warframe · Referentiebeeld, niet mijn eigen Fashionframe.",
    urielAlt: "Uriel in een vurige Warframe-scène",
    jinxTitle: "Arcane / Jinx",
    jinxLead: "Jinx is mijn favoriete personage. Vox is mijn eigen personage. Jinx is de favoriet.",
    jinxNote: "Jinx / Arcane · Personagebeeld.",
    jinxAlt: "Jinx uit Arcane, met een capuchon",
    musicTitle: "Hardcore & uptempo",
    musicLead: "Hardcore, frenchcore en uptempo luister ik het meest. GPF is mijn favoriet. Krowdexx, Yoshiko en Deadly Guns zitten ook in de rotatie.",
    musicAlt: "GPF op het podium voor een festivalpubliek",
    aboutKicker: "05 / Over & contact",
    aboutTitle: "Nog steeds Gilian.",
    aboutLead: "Afgestudeerd in Computer Science aan Hogeschool Rotterdam in 2026. Ik werk nu als software engineer bij Spaux.",
    aboutFocus: "Ik richt me op backends, authenticatie, automatisering en self-hosted Linux- en Docker-infrastructuur.",
    stackTitle: "Stack",
    contactTitle: "Zin om te praten?",
    contactLead: "Over een project, iets wat ik heb gebouwd, of je eigen setup. Stuur me een bericht.",
    copyEmail: "Kopieer e-mail",
    copied: "Gekopieerd",
    emailCopied: "E-mail gekopieerd",
    github: "GitHub",
    privacy: "Privacy & cookies",
    backTop: "Terug naar het begin",
    dockLabel: "Sectienavigatie",
    footerMark: "Voxxai / VOX",
    days: [
      { day: "Maandag", time: "20:00 – 22:00" },
      { day: "Donderdag", time: "20:00 – 22:00" },
      { day: "Zaterdag", time: "20:00 – 23:00" },
      { day: "Zondag", time: "13:00 – 16:00" },
    ],
    stack: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Docker", "Linux", "Git", "Rust"],
    projects: [
      {
        id: "voxxai-bot",
        kicker: "Self-hosted / Privé",
        title: "voxxai-bot & Pi 5-stack",
        summary: "Discord- en Twitch-bots op een Raspberry Pi 5, met Docker, PostgreSQL, een live dashboard, EventSub, Tailscale en een Cloudflare Tunnel.",
        description:
          "voxxai-bot is de self-hosted Discord- en Twitch-stack die ik voor de stream draai. Die staat op een Raspberry Pi 5 in Docker met PostgreSQL. De Pi host ook een realtime SSE-dashboard, Twitch EventSub inclusief Kasteelmunt-channel points, Tailscale en een Cloudflare Tunnel.",
        note: "De bron blijft privé. De bot beheert de setup. Ik moet nog steeds zelf de stream doen.",
        tags: ["Raspberry Pi 5", "Docker", "PostgreSQL", "SSE", "EventSub", "Tailscale", "Cloudflare Tunnel"],
      },
      {
        id: "overlays-linktree",
        kicker: "Stream / Publieke linkhub",
        title: "Overlays & Linktree",
        summary: "Eigen OBS-overlays voor Voxxai Castle, plus de persoonlijke linkpagina op linktree.voxxai.dev.",
        description:
          "De Castle-overlays zijn eigen OBS-scènes vanuit dezelfde self-hosted stack. De publieke linkhub staat op linktree.voxxai.dev en wijst naar het portfolio, Twitch, GitHub en socials.",
        note: "De overlaybron blijft privé. De linkpagina is publiek.",
        tags: ["OBS", "Overlays", "Linktree", "Voxxai Castle"],
        href: "https://linktree.voxxai.dev",
        hrefLabel: "Open Linktree",
      },
    ],
    sections: [
      { id: "top", label: "Home" },
      { id: "projects", label: "Projecten" },
      { id: "stream", label: "Stream" },
      { id: "offclock", label: "Vrij" },
      { id: "about", label: "Over" },
    ],
  },
};
