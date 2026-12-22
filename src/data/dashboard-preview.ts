export const SCENES = ["Starting", "Main", "Intermission", "BRB", "Ending"] as const;
export type SceneName = (typeof SCENES)[number];

export const EVENT_FILTERS = ["all", "twitch", "discord", "system"] as const;
export type EventFilter = (typeof EVENT_FILTERS)[number];
export type EventSource = Exclude<EventFilter, "all">;

export const CONTAINER_FILTERS = ["all", "running", "idle"] as const;
export type ContainerFilter = (typeof CONTAINER_FILTERS)[number];
export type ContainerHealth = Exclude<ContainerFilter, "all">;

export const DASH_VIEWS = ["overzicht", "containers", "twitch", "songs", "moderatie"] as const;
export type DashView = (typeof DASH_VIEWS)[number];

export const MOD_ACTIONS = ["log-only", "delete", "timeout"] as const;
export type ModAction = (typeof MOD_ACTIONS)[number];

export const LIB_SOURCES = [
  "Aceternity UI",
  "React Bits",
  "Motion Primitives",
  "Animate UI",
  "Cult UI",
  "affectUI",
  "Libraries.dev",
] as const;
export type LibSource = (typeof LIB_SOURCES)[number];

export type CastleEvent = {
  id: string;
  source: EventSource;
  title: string;
  detail: string;
  at: string;
  minutesAgo: number;
};

export type CastleContainer = {
  id: string;
  name: string;
  role: string;
  health: ContainerHealth;
  uptime: string;
  note: string;
  cpu: number;
  mem: string;
  logs: string[];
  spark: number[];
};

export type CastleTrack = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
};

export type SongRequest = {
  id: string;
  trackId: string;
  requester: string;
  status: "wacht" | "speelt" | "klaar";
};

export type ModRule = {
  id: string;
  name: string;
  hint: string;
  action: ModAction;
};

export type IslandPayload = {
  kicker: string;
  title: string;
  detail: string;
};

export const INITIAL_CONTAINERS: CastleContainer[] = [
  {
    id: "bot",
    name: "voxxai-bot",
    role: "Discord",
    health: "running",
    uptime: "18d 06h",
    note: "Gateway verbonden",
    cpu: 4.2,
    mem: "186 MB",
    logs: ["[ok] Discord gateway ready", "[ok] Castle roles synced", "[ok] Slash commands live"],
    spark: [3, 4, 3.6, 4.4, 4.1, 4.8, 4.2],
  },
  {
    id: "twitch",
    name: "voxxai-twitch-bot",
    role: "Twitch",
    health: "running",
    uptime: "18d 06h",
    note: "Chat + EventSub",
    cpu: 3.1,
    mem: "142 MB",
    logs: ["[ok] EventSub websocket live", "[ok] Channel voxxaii subscribed", "[ok] Song requests armed"],
    spark: [2.4, 2.8, 3.2, 2.9, 3.4, 3.0, 3.1],
  },
  {
    id: "dashboard",
    name: "voxxai-dashboard",
    role: "Dashboard",
    health: "running",
    uptime: "18d 05h",
    note: "Lokale command UI",
    cpu: 1.4,
    mem: "98 MB",
    logs: ["[ok] Preview UI mounted", "[ok] Health endpoint 200", "[ok] Session cache warm"],
    spark: [1.1, 1.3, 1.2, 1.5, 1.4, 1.3, 1.4],
  },
  {
    id: "postgres",
    name: "voxxai-postgres",
    role: "Postgres",
    health: "running",
    uptime: "41d 12h",
    note: "Primaire opslag",
    cpu: 2.2,
    mem: "312 MB",
    logs: ["[ok] Accepting connections", "[ok] Nightly dump armed 04:00", "[ok] WAL healthy"],
    spark: [2.0, 2.1, 2.4, 2.2, 2.3, 2.1, 2.2],
  },
  {
    id: "tailscale",
    name: "voxxai-tailscale",
    role: "Tailscale",
    health: "running",
    uptime: "41d 12h",
    note: "Mesh online",
    cpu: 0.6,
    mem: "41 MB",
    logs: ["[ok] Mesh online", "[ok] Peer handshake ok", "[ok] MagicDNS ready"],
    spark: [0.4, 0.5, 0.6, 0.5, 0.7, 0.6, 0.6],
  },
  {
    id: "wolow",
    name: "voxxai-wolow-relay",
    role: "Relay",
    health: "idle",
    uptime: "41d 11h",
    note: "Stand-by, laatste ping ok",
    cpu: 0.2,
    mem: "28 MB",
    logs: ["[idle] Relay waiting", "[ok] Last ping ok", "[idle] No active fan-out"],
    spark: [0.2, 0.2, 0.3, 0.2, 0.2, 0.3, 0.2],
  },
];

export const TRACKS: CastleTrack[] = [
  { id: "our-life", title: "Our Life", artist: "Sickmode & Krowdexx", album: "Vox Intro", duration: 210 },
  { id: "1527", title: "1527", artist: "Sefa", album: "Castle rotation", duration: 198 },
  { id: "icons", title: "ICONS", artist: "Krowdexx", album: "ICONS", duration: 231 },
  { id: "lose-it", title: "LOSE IT", artist: "Krowdexx & Sickmode", album: "ICONS", duration: 221 },
  { id: "all-you-freaks", title: "All You Freaks", artist: "Krowdexx", album: "ICONS", duration: 207 },
  { id: "smash", title: "SM4$H THE SPE4K3R$!", artist: "Krowdexx & Barber", album: "ICONS", duration: 178 },
];

export const INITIAL_REQUESTS: SongRequest[] = [
  { id: "r1", trackId: "our-life", requester: "ridder_nova", status: "speelt" },
  { id: "r2", trackId: "1527", requester: "kasteelwacht", status: "wacht" },
  { id: "r3", trackId: "icons", requester: "emberlane", status: "wacht" },
];

export const INITIAL_RULES: ModRule[] = [
  { id: "caps", name: "Caps lock", hint: "Berichten in kapitalen", action: "delete" },
  { id: "links", name: "Links", hint: "Onbekende URLs in chat", action: "timeout" },
  { id: "spam", name: "Herhaling", hint: "Zelfde zin te snel achter elkaar", action: "timeout" },
  { id: "words", name: "Woordenlijst", hint: "Geblokkeerde termen", action: "delete" },
  { id: "emote", name: "Emote flood", hint: "Te veel emotes in één bericht", action: "log-only" },
];

export const INITIAL_EVENTS: CastleEvent[] = [
  { id: "e1", source: "twitch", title: "Nieuwe ridders", detail: "nachtwacht_nl followed the Castle.", at: "21:14", minutesAgo: 4 },
  { id: "e2", source: "twitch", title: "Kasteelmunt", detail: "Channel point: overlay flash redeemed.", at: "21:09", minutesAgo: 9 },
  { id: "e3", source: "twitch", title: "Song request", detail: "1527 — Sefa queued from chat.", at: "21:02", minutesAgo: 16 },
  { id: "e4", source: "discord", title: "Status check", detail: "voxxaibot reported Castle systems nominal.", at: "20:58", minutesAgo: 20 },
  { id: "e5", source: "system", title: "Auto-deploy", detail: "Pi pull succeeded. Containers stayed healthy.", at: "20:41", minutesAgo: 37 },
];

export const PI_METRICS = {
  cpuTemp: 45.8,
  cpuPercent: 18,
  ramUsed: 1.2,
  ramTotal: 7.9,
  diskUsed: 13,
  diskTotal: 117,
  diskPercent: 11,
  viewers: 128,
  kasteelmunt: 8420,
  alerts: 3,
  uptimeHours: 438,
  postgresBackup: "04:00 Postgres",
  gdriveBackup: "04:20 GDrive",
} as const;

export const CPU_SPARK = [14, 16, 15, 18, 17, 19, 18, 16, 18];
export const RAM_SPARK = [14, 15, 15, 16, 15, 15, 16, 15, 15];
export const NET_SPARK = [22, 28, 24, 31, 27, 35, 29, 33, 30];

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function nowStamp(): string {
  return new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function relativeStamp(minutesAgo: number): string {
  if (minutesAgo <= 0) return "zojuist";
  if (minutesAgo === 1) return "1 min geleden";
  if (minutesAgo < 60) return `${minutesAgo} min geleden`;
  const hours = Math.floor(minutesAgo / 60);
  return hours === 1 ? "1 uur geleden" : `${hours} uur geleden`;
}

export function viewLabel(view: DashView): string {
  switch (view) {
    case "overzicht":
      return "Overzicht";
    case "containers":
      return "Containers";
    case "twitch":
      return "Twitch & alerts";
    case "songs":
      return "Song requests";
    case "moderatie":
      return "Moderatie";
    default: {
      const exhaustive: never = view;
      return exhaustive;
    }
  }
}

export function eventFilterLabel(filter: EventFilter): string {
  switch (filter) {
    case "all":
      return "Alles";
    case "twitch":
      return "Twitch";
    case "discord":
      return "Discord";
    case "system":
      return "Systeem";
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

export function containerFilterLabel(filter: ContainerFilter): string {
  switch (filter) {
    case "all":
      return "Alles";
    case "running":
      return "Actief";
    case "idle":
      return "Idle";
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

export function sourceLabel(source: EventSource): string {
  switch (source) {
    case "twitch":
      return "Twitch";
    case "discord":
      return "Discord";
    case "system":
      return "Systeem";
    default: {
      const exhaustive: never = source;
      return exhaustive;
    }
  }
}

export function healthLabel(health: ContainerHealth): string {
  switch (health) {
    case "running":
      return "Actief";
    case "idle":
      return "Idle";
    default: {
      const exhaustive: never = health;
      return exhaustive;
    }
  }
}

export function modActionLabel(action: ModAction): string {
  switch (action) {
    case "log-only":
      return "log-only";
    case "delete":
      return "delete";
    case "timeout":
      return "timeout";
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}

export function requestStatusLabel(status: SongRequest["status"]): string {
  switch (status) {
    case "wacht":
      return "Wacht";
    case "speelt":
      return "Speelt";
    case "klaar":
      return "Klaar";
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}

export function trackById(id: string): CastleTrack {
  return TRACKS.find((track) => track.id === id) ?? TRACKS[0];
}
