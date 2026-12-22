export const SCENES = ["Starting", "Main", "Intermission", "BRB", "Ending"] as const;
export type SceneName = (typeof SCENES)[number];

export const EVENT_FILTERS = ["all", "twitch", "discord", "system"] as const;
export type EventFilter = (typeof EVENT_FILTERS)[number];
export type EventSource = Exclude<EventFilter, "all">;

export const CONTAINER_FILTERS = ["all", "running", "idle"] as const;
export type ContainerFilter = (typeof CONTAINER_FILTERS)[number];
export type ContainerHealth = Exclude<ContainerFilter, "all">;

export type CastleEvent = {
  id: string;
  source: EventSource;
  title: string;
  detail: string;
  at: string;
};

export type CastleContainer = {
  id: string;
  name: string;
  role: string;
  health: ContainerHealth;
  uptime: string;
  note: string;
};

export type CastleTrack = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
};

export const INITIAL_CONTAINERS: CastleContainer[] = [
  { id: "bot", name: "voxxai-bot", role: "Discord", health: "running", uptime: "18d 06h", note: "Gateway connected" },
  { id: "twitch", name: "voxxai-twitch-bot", role: "Twitch", health: "running", uptime: "18d 06h", note: "Chat + EventSub" },
  { id: "dashboard", name: "voxxai-dashboard", role: "Dashboard", health: "running", uptime: "18d 05h", note: "Local command UI" },
  { id: "postgres", name: "voxxai-postgres", role: "Postgres", health: "running", uptime: "41d 12h", note: "Primary store" },
  { id: "tailscale", name: "voxxai-tailscale", role: "Tailscale", health: "running", uptime: "41d 12h", note: "Mesh online" },
  { id: "wolow", name: "voxxai-wolow-relay", role: "Relay", health: "idle", uptime: "41d 11h", note: "Standby, last ping ok" },
];

export const TRACKS: CastleTrack[] = [
  { id: "our-life", title: "Our Life", artist: "Sickmode & Krowdexx", album: "Vox Intro", duration: 210 },
  { id: "1527", title: "1527", artist: "Sefa", album: "Castle rotation", duration: 198 },
  { id: "icons", title: "ICONS", artist: "Krowdexx", album: "ICONS", duration: 231 },
  { id: "lose-it", title: "LOSE IT", artist: "Krowdexx & Sickmode", album: "ICONS", duration: 221 },
  { id: "all-you-freaks", title: "All You Freaks", artist: "Krowdexx", album: "ICONS", duration: 207 },
  { id: "smash", title: "SM4$H THE SPE4K3R$!", artist: "Krowdexx & Barber", album: "ICONS", duration: 178 },
];

export const INITIAL_EVENTS: CastleEvent[] = [
  { id: "e1", source: "twitch", title: "Nieuwe ridders", detail: "nachtwacht_nl followed the Castle.", at: "21:14" },
  { id: "e2", source: "twitch", title: "Kasteelmunt", detail: "Channel point: overlay flash redeemed.", at: "21:09" },
  { id: "e3", source: "twitch", title: "Song request", detail: "1527 — Sefa queued from chat.", at: "21:02" },
  { id: "e4", source: "discord", title: "Status check", detail: "voxxaibot reported Castle systems nominal.", at: "20:58" },
  { id: "e5", source: "system", title: "Auto-deploy", detail: "Pi pull succeeded. Containers stayed healthy.", at: "20:41" },
];

export const PI_METRICS = {
  cpuTemp: 45.8,
  ramUsed: 1.2,
  ramTotal: 7.9,
  diskUsed: 13,
  diskTotal: 117,
  diskPercent: 11,
  postgresBackup: "04:00 Postgres",
  gdriveBackup: "04:20 GDrive",
} as const;

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function nowStamp(): string {
  return new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function eventFilterLabel(filter: EventFilter): string {
  switch (filter) {
    case "all":
      return "All";
    case "twitch":
      return "Twitch";
    case "discord":
      return "Discord";
    case "system":
      return "System";
    default: {
      const exhaustive: never = filter;
      return exhaustive;
    }
  }
}

export function containerFilterLabel(filter: ContainerFilter): string {
  switch (filter) {
    case "all":
      return "All";
    case "running":
      return "Running";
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
      return "System";
    default: {
      const exhaustive: never = source;
      return exhaustive;
    }
  }
}

export function healthLabel(health: ContainerHealth): string {
  switch (health) {
    case "running":
      return "Running";
    case "idle":
      return "Idle";
    default: {
      const exhaustive: never = health;
      return exhaustive;
    }
  }
}
