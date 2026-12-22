"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Boxes,
  Command,
  LayoutDashboard,
  MessageSquare,
  Music2,
  Pause,
  Play,
  Radio,
  Shield,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import {
  CONTAINER_FILTERS,
  CPU_SPARK,
  DASH_VIEWS,
  EVENT_FILTERS,
  INITIAL_CONTAINERS,
  INITIAL_EVENTS,
  INITIAL_REQUESTS,
  INITIAL_RULES,
  MOD_ACTIONS,
  NET_SPARK,
  PI_METRICS,
  RAM_SPARK,
  SCENES,
  TRACKS,
  containerFilterLabel,
  eventFilterLabel,
  formatClock,
  healthLabel,
  modActionLabel,
  nowStamp,
  relativeStamp,
  requestStatusLabel,
  sourceLabel,
  trackById,
  viewLabel,
  type CastleContainer,
  type CastleEvent,
  type ContainerFilter,
  type DashView,
  type EventFilter,
  type EventSource,
  type IslandPayload,
  type LibSource,
  type ModAction,
  type SceneName,
  type SongRequest,
} from "@/data/dashboard-preview";
import {
  BeamBorder,
  ClickSparks,
  EmberField,
  InspectorBadge,
  MagneticButton,
  MagnifyDock,
  Odometer,
  PulseDot,
  SPRING,
  ScrambleText,
  Segmented,
  ShinyText,
  Sparkline,
  SpotlightCard,
  SpringSwitch,
  TiltHero,
  Tooltip,
} from "./primitives";
import "./dashboard.css";

function pushEvent(events: CastleEvent[], next: Omit<CastleEvent, "id" | "at" | "minutesAgo">): CastleEvent[] {
  return [{ ...next, id: `evt-${Date.now()}-${events.length}`, at: nowStamp(), minutesAgo: 0 }, ...events].slice(0, 40);
}

function sourceIcon(source: EventSource) {
  switch (source) {
    case "twitch":
      return <Radio size={15} aria-hidden="true" />;
    case "discord":
      return <MessageSquare size={15} aria-hidden="true" />;
    case "system":
      return <Activity size={15} aria-hidden="true" />;
    default: {
      const exhaustive: never = source;
      return exhaustive;
    }
  }
}

function viewIcon(view: DashView) {
  switch (view) {
    case "overzicht":
      return <LayoutDashboard size={18} aria-hidden="true" />;
    case "containers":
      return <Boxes size={18} aria-hidden="true" />;
    case "twitch":
      return <Radio size={18} aria-hidden="true" />;
    case "songs":
      return <Music2 size={18} aria-hidden="true" />;
    case "moderatie":
      return <Shield size={18} aria-hidden="true" />;
    default: {
      const exhaustive: never = view;
      return exhaustive;
    }
  }
}

function bumpSpark(values: number[], next: number): number[] {
  return [...values.slice(1), next];
}

export function CastleDashboard() {
  const reduce = useReducedMotion();
  const [view, setView] = useState<DashView>("overzicht");
  const [inspector, setInspector] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [isLive, setIsLive] = useState(true);
  const [scene, setScene] = useState<SceneName>("Main");
  const [micMuted, setMicMuted] = useState(false);
  const [queuePaused, setQueuePaused] = useState(false);
  const [eventSubLive, setEventSubLive] = useState(true);
  const [containerFilter, setContainerFilter] = useState<ContainerFilter>("all");
  const [eventFilter, setEventFilter] = useState<EventFilter>("all");
  const [events, setEvents] = useState<CastleEvent[]>(INITIAL_EVENTS);
  const [requests, setRequests] = useState<SongRequest[]>(INITIAL_REQUESTS);
  const [rules, setRules] = useState(INITIAL_RULES);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(42);
  const [volume, setVolume] = useState(72);
  const [viewers, setViewers] = useState<number>(PI_METRICS.viewers);
  const [cpu, setCpu] = useState<number>(PI_METRICS.cpuPercent);
  const [ram, setRam] = useState<number>(PI_METRICS.ramUsed);
  const [kasteelmunt, setKasteelmunt] = useState<number>(PI_METRICS.kasteelmunt);
  const [alerts, setAlerts] = useState<number>(PI_METRICS.alerts);
  const [cpuSpark, setCpuSpark] = useState<number[]>([...CPU_SPARK]);
  const [ramSpark, setRamSpark] = useState<number[]>([...RAM_SPARK]);
  const [netSpark, setNetSpark] = useState<number[]>([...NET_SPARK]);
  const [island, setIsland] = useState<IslandPayload | null>(null);
  const [islandOpen, setIslandOpen] = useState(false);
  const [detail, setDetail] = useState<CastleContainer | CastleEvent | null>(null);

  const track = TRACKS[trackIndex];
  const visibleContainers = useMemo(() => {
    if (containerFilter === "all") return INITIAL_CONTAINERS;
    return INITIAL_CONTAINERS.filter((item) => item.health === containerFilter);
  }, [containerFilter]);

  const visibleEvents = useMemo(() => {
    if (eventFilter === "all") return events;
    return events.filter((item) => item.source === eventFilter);
  }, [eventFilter, events]);

  const fireIsland = useCallback((payload: IslandPayload) => {
    setIsland(payload);
    setIslandOpen(true);
  }, []);

  const toggleLive = useCallback(() => {
    const next = !isLive;
    setIsLive(next);
    setEvents((eventsNow) =>
      pushEvent(eventsNow, {
        source: "twitch",
        title: next ? "De poort is open" : "De poort is dicht",
        detail: next ? "Stream preview staat op LIVE." : "Stream preview staat op OFFLINE.",
      }),
    );
  }, [isLive]);

  const simulate = useCallback(
    (kind: "ridder" | "munt" | "song" | "cpu") => {
      switch (kind) {
        case "ridder":
          setAlerts((count) => count + 1);
          setEvents((current) =>
            pushEvent(current, {
              source: "twitch",
              title: "Nieuwe ridder",
              detail: "emberlane is het kasteel binnengekomen.",
            }),
          );
          fireIsland({ kicker: "Twitch", title: "Nieuwe ridder", detail: "emberlane volgt voxxaii." });
          return;
        case "munt":
          setKasteelmunt((value) => value + 250);
          setEvents((current) =>
            pushEvent(current, {
              source: "twitch",
              title: "Kasteelmunt",
              detail: "kasteelwacht redeemed overlay flash.",
            }),
          );
          fireIsland({ kicker: "Kasteelmunt", title: "+250", detail: "Channel point redeem op voxxaii." });
          return;
        case "song":
          setRequests((current) => [
            { id: `req-${Date.now()}`, trackId: "lose-it", requester: "ridder_nova", status: "wacht" },
            ...current,
          ]);
          setEvents((current) =>
            pushEvent(current, {
              source: "twitch",
              title: "Song request",
              detail: "LOSE IT — Krowdexx & Sickmode in de wachtrij.",
            }),
          );
          fireIsland({ kicker: "Song request", title: "LOSE IT", detail: "ridder_nova zette een track in de rij." });
          return;
        case "cpu":
          setCpu(37);
          setCpuSpark((spark) => bumpSpark(spark, 37));
          setEvents((current) =>
            pushEvent(current, {
              source: "system",
              title: "CPU spike",
              detail: "voxxai-srv-01 piekte kort naar 37%.",
            }),
          );
          fireIsland({ kicker: "Pi 5", title: "CPU spike", detail: "voxxai-srv-01 zit tijdelijk op 37%." });
          return;
        default: {
          const exhaustive: never = kind;
          return exhaustive;
        }
      }
    },
    [fireIsland],
  );

  const paletteItems = useMemo(() => {
    const views = DASH_VIEWS.map((item) => ({ id: item, label: viewLabel(item), run: () => setView(item) }));
    const actions = [
      { id: "live", label: isLive ? "Zet stream offline" : "Zet stream live", run: () => toggleLive() },
      { id: "ridder", label: "Simuleer nieuwe ridder", run: () => simulate("ridder") },
      { id: "munt", label: "Simuleer Kasteelmunt", run: () => simulate("munt") },
      { id: "song", label: "Simuleer song request", run: () => simulate("song") },
      { id: "cpu", label: "Simuleer CPU spike", run: () => simulate("cpu") },
    ];
    const query = paletteQuery.trim().toLowerCase();
    return [...views, ...actions].filter((item) => item.label.toLowerCase().includes(query));
  }, [isLive, paletteQuery, simulate, toggleLive]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((current) => {
        if (current + 1 < track.duration) return current + 1;
        setTrackIndex((index) => (index + 1) % TRACKS.length);
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, track.duration]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setViewers((current) => Math.max(96, current + (current % 2 === 0 ? 1 : -1)));
      setCpu((current) => {
        const next = Math.min(42, Math.max(12, current + (current > 20 ? -1 : 1)));
        setCpuSpark((spark) => bumpSpark(spark, next));
        return next;
      });
      setRam((current) => {
        const next = Number((current + (current > 1.25 ? -0.02 : 0.02)).toFixed(2));
        setRamSpark((spark) => bumpSpark(spark, Math.round((next / PI_METRICS.ramTotal) * 100)));
        return next;
      });
      setNetSpark((spark) => bumpSpark(spark, 24 + ((spark[spark.length - 1] ?? 24) % 12)));
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!islandOpen) return;
    const timer = window.setTimeout(() => setIslandOpen(false), 4200);
    return () => window.clearTimeout(timer);
  }, [islandOpen, island]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setDetail(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function selectScene(next: SceneName) {
    setScene(next);
    setEvents((current) =>
      pushEvent(current, {
        source: "system",
        title: "OBS scene",
        detail: `Scene collection Voxxai Castle naar ${next}.`,
      }),
    );
  }

  function dismissEvent(id: string) {
    setEvents((current) => current.filter((item) => item.id !== id));
  }

  function skip(delta: number) {
    setTrackIndex((index) => (index + delta + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  }

  function badge(source: LibSource) {
    return <InspectorBadge source={source} on={inspector} />;
  }

  return (
    <div className="castle-dash" lang="nl">
      <div className="cd-aurora" aria-hidden="true" />
      <EmberField />
      <ClickSparks />

      <div className="cd-shell">
        <header className="cd-top">
          <div className="cd-brand">
            <h1 className="cd-wordmark">
              <ShinyText>Voxxai</ShinyText> <span>Castle</span>
            </h1>
            <span className="cd-status-pill">
              <PulseDot tone={isLive ? "live" : "idle"} />
              {isLive ? "De poort is open" : "De poort is dicht"}
            </span>
          </div>
          <div className="cd-top-meta">
            <SpringSwitch checked={isLive} onToggle={toggleLive} label={isLive ? "Live" : "Offline"} />
            <span className="cd-pill">
              Broadcaster <strong>voxxaii</strong>
            </span>
            <button type="button" className="cd-chip" onClick={() => setPaletteOpen(true)}>
              <Command size={14} aria-hidden="true" /> ⌘K
            </button>
            <button
              type="button"
              className="cd-chip"
              aria-pressed={inspector}
              onClick={() => setInspector((value) => !value)}
            >
              UI Bronnen (7)
            </button>
          </div>
        </header>

        <div className="cd-island-wrap">
          {badge("Cult UI")}
          <motion.button
            type="button"
            className={`cd-island${islandOpen ? " is-open" : ""}`}
            layout={!reduce}
            onClick={() => setIslandOpen((open) => !open)}
            transition={reduce ? { duration: 0 } : SPRING}
          >
            <PulseDot tone={eventSubLive ? "live" : "idle"} />
            {islandOpen && island ? (
              <span className="cd-island-rich">
                <small>{island.kicker}</small>
                <strong>{island.title}</strong>
                <em>{island.detail}</em>
              </span>
            ) : (
              <span>
                voxxai-srv-01 • 6/6 healthy • EventSub {eventSubLive ? "Live" : "Idle"}
              </span>
            )}
          </motion.button>
        </div>

        <div className="cd-sim">
          {badge("affectUI")}
          <span>Simuleer event</span>
          <MagneticButton className="cd-btn" onClick={() => simulate("ridder")}>
            + Nieuwe ridder
          </MagneticButton>
          <MagneticButton className="cd-btn" onClick={() => simulate("munt")}>
            + Kasteelmunt
          </MagneticButton>
          <MagneticButton className="cd-btn" onClick={() => simulate("song")}>
            + Song Request
          </MagneticButton>
          <MagneticButton className="cd-btn cd-btn-primary" onClick={() => simulate("cpu")}>
            CPU Spike
          </MagneticButton>
        </div>

        <LayoutGroup>
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              className="cd-view"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {view === "overzicht" ? (
                <>
                  <TiltHero>
                    {badge("Aceternity UI")}
                    <BeamBorder>
                      <div className="cd-hero">
                        <div>
                          <p className="cd-kicker">Live streamcommando</p>
                          <h2>
                            <ScrambleText text={isLive ? "Kasteel is live" : "Poort is dicht"} />
                          </h2>
                          <p className="cd-hero-copy">
                            voxxai-srv-01 draait de Castle stack. Scene <strong>{scene}</strong> · mic{" "}
                            {micMuted ? "gedempt" : "open"}.
                          </p>
                        </div>
                        <div className="cd-hero-stats">
                          <div>
                            <span className="cd-stat-label">Kijkers</span>
                            <Odometer value={viewers} pad={3} />
                          </div>
                          <div>
                            <span className="cd-stat-label">Kasteelmunt</span>
                            <ShinyText>
                              <Odometer value={kasteelmunt} pad={4} />
                            </ShinyText>
                          </div>
                          <div>
                            <span className="cd-stat-label">Alerts</span>
                            <Odometer value={alerts} pad={2} />
                          </div>
                        </div>
                      </div>
                    </BeamBorder>
                  </TiltHero>

                  <div className="cd-bento">
                    <SpotlightCard labelledBy="stream-title">
                      {badge("React Bits")}
                      <div className="cd-card-head">
                        <div>
                          <h2 id="stream-title">Stream controls</h2>
                          <p className="cd-card-sub">OBS · Voxxai Castle</p>
                        </div>
                      </div>
                      <Segmented
                        value={scene}
                        options={SCENES}
                        onChange={selectScene}
                        layoutId="scene-pill"
                        labelFor={(item) => item}
                      />
                      <div className="cd-actions">
                        <MagneticButton className="cd-btn" pressed={micMuted} onClick={() => setMicMuted((value) => !value)}>
                          {micMuted ? "Unmute mic" : "Mute mic"}
                        </MagneticButton>
                        <MagneticButton className="cd-btn cd-btn-primary" onClick={() => simulate("munt")}>
                          Overlay alert test
                        </MagneticButton>
                        <MagneticButton className="cd-btn" pressed={queuePaused} onClick={() => setQueuePaused((value) => !value)}>
                          {queuePaused ? "Hervat Kasteelmunt" : "Pauzeer Kasteelmunt"}
                        </MagneticButton>
                      </div>
                    </SpotlightCard>

                    <SpotlightCard labelledBy="metrics-title">
                      {badge("Motion Primitives")}
                      <div className="cd-card-head">
                        <div>
                          <h2 id="metrics-title">Pi 5 metrics</h2>
                          <p className="cd-card-sub">voxxai-srv-01 · preview telemetry</p>
                        </div>
                        <span className="cd-pill">
                          <PulseDot /> Gezond
                        </span>
                      </div>
                      <div className="cd-metric-grid">
                        <article>
                          <span>CPU</span>
                          <strong>
                            <Odometer value={cpu} />%
                          </strong>
                          <Sparkline values={cpuSpark} />
                        </article>
                        <article>
                          <span>RAM</span>
                          <strong>
                            {ram.toFixed(2)} / {PI_METRICS.ramTotal.toFixed(1)} GB
                          </strong>
                          <Sparkline values={ramSpark} tone="gold" />
                        </article>
                        <article>
                          <span>Netwerk</span>
                          <strong>
                            <Odometer value={netSpark[netSpark.length - 1] ?? 30} /> Mb/s
                          </strong>
                          <Sparkline values={netSpark} />
                        </article>
                        <article>
                          <span>Temp / disk</span>
                          <strong>
                            {PI_METRICS.cpuTemp.toFixed(1)} °C · {PI_METRICS.diskUsed}/{PI_METRICS.diskTotal} GB
                          </strong>
                          <p className="cd-card-sub">
                            Backup {PI_METRICS.postgresBackup} · {PI_METRICS.gdriveBackup}
                          </p>
                        </article>
                      </div>
                    </SpotlightCard>
                  </div>
                </>
              ) : null}

              {view === "containers" ? (
                <SpotlightCard labelledBy="containers-title">
                  {badge("Motion Primitives")}
                  <div className="cd-card-head">
                    <div>
                      <h2 id="containers-title">
                        <ScrambleText text="Containers" />
                      </h2>
                      <p className="cd-card-sub">Zes Docker-services op de Pi</p>
                    </div>
                    <Segmented
                      value={containerFilter}
                      options={CONTAINER_FILTERS}
                      onChange={setContainerFilter}
                      layoutId="container-pill"
                      labelFor={containerFilterLabel}
                    />
                  </div>
                  <div className="cd-rows">
                    {visibleContainers.map((item) => (
                      <motion.button
                        key={item.id}
                        type="button"
                        className="cd-row"
                        layoutId={`container-${item.id}`}
                        onClick={() => setDetail(item)}
                      >
                        <div>
                          <h3>{item.name}</h3>
                          <p>
                            {item.role} · {item.uptime}
                          </p>
                        </div>
                        <Tooltip label={item.note}>
                          <span className="cd-health" data-health={item.health}>
                            <PulseDot tone={item.health === "running" ? "gold" : "idle"} />
                            {healthLabel(item.health)}
                          </span>
                        </Tooltip>
                      </motion.button>
                    ))}
                  </div>
                </SpotlightCard>
              ) : null}

              {view === "twitch" ? (
                <SpotlightCard labelledBy="twitch-title">
                  {badge("Animate UI")}
                  <div className="cd-card-head">
                    <div>
                      <h2 id="twitch-title">
                        <ScrambleText text="Twitch & alerts" />
                      </h2>
                      <p className="cd-card-sub">Kanaal voxxaii · EventSub</p>
                    </div>
                    <SpringSwitch checked={eventSubLive} onToggle={() => setEventSubLive((value) => !value)} label="EventSub" />
                  </div>
                  <Segmented
                    value={eventFilter}
                    options={EVENT_FILTERS}
                    onChange={setEventFilter}
                    layoutId="event-pill"
                    labelFor={eventFilterLabel}
                  />
                  <ul className="cd-events">
                    <AnimatePresence initial={false}>
                      {visibleEvents.map((item) => (
                        <motion.li
                          key={item.id}
                          className="cd-event"
                          layout={!reduce}
                          drag={reduce ? false : "x"}
                          dragConstraints={{ left: 0, right: 0 }}
                          onDragEnd={(_, info) => {
                            if (Math.abs(info.offset.x) > 80) dismissEvent(item.id);
                          }}
                          initial={reduce ? false : { opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={reduce ? undefined : { opacity: 0, x: 80 }}
                          onClick={() => setDetail(item)}
                        >
                          <span className="cd-badge" data-source={item.source} aria-label={sourceLabel(item.source)}>
                            {sourceIcon(item.source)}
                          </span>
                          <div>
                            <strong>{item.title}</strong>
                            <p>{item.detail}</p>
                          </div>
                          <time>{relativeStamp(item.minutesAgo)}</time>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                  {visibleEvents.length === 0 ? <p className="cd-empty">Geen events in dit filter.</p> : null}
                </SpotlightCard>
              ) : null}

              {view === "songs" ? (
                <div className="cd-bento">
                  <SpotlightCard labelledBy="player-title">
                    {badge("Cult UI")}
                    <div className="cd-card-head">
                      <div>
                        <h2 id="player-title">Vox Intro</h2>
                        <p className="cd-card-sub">Hardstyle preview · geen live audio</p>
                      </div>
                    </div>
                    <div className="cd-now">
                      <div className="cd-art" aria-hidden="true">
                        VX
                      </div>
                      <div>
                        <strong>{track.title}</strong>
                        <span>
                          {track.artist} · {track.album}
                        </span>
                      </div>
                      <div className={`cd-eq${playing ? " is-playing" : ""}`} aria-hidden="true">
                        <i /><i /><i /><i /><i />
                      </div>
                    </div>
                    <div className="cd-progress">
                      <span>{formatClock(elapsed)}</span>
                      <input
                        type="range"
                        min={0}
                        max={track.duration}
                        value={elapsed}
                        aria-label="Track progress"
                        onChange={(event) => setElapsed(Number(event.target.value))}
                      />
                      <span>{formatClock(track.duration)}</span>
                    </div>
                    <div className="cd-transport">
                      <button type="button" className="cd-icon-btn" aria-label="Vorige track" onClick={() => skip(-1)}>
                        <SkipBack size={16} aria-hidden="true" />
                      </button>
                      <MagneticButton className="cd-btn cd-btn-primary" pressed={playing} onClick={() => setPlaying((value) => !value)}>
                        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                        {playing ? "Pauze" : "Speel"}
                      </MagneticButton>
                      <button type="button" className="cd-icon-btn" aria-label="Volgende track" onClick={() => skip(1)}>
                        <SkipForward size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <label className="cd-volume">
                      <Volume2 size={16} aria-hidden="true" />
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={volume}
                        aria-label="Volume"
                        onChange={(event) => setVolume(Number(event.target.value))}
                      />
                      <span>{volume}%</span>
                    </label>
                  </SpotlightCard>
                  <SpotlightCard labelledBy="queue-title">
                    <div className="cd-card-head">
                      <div>
                        <h2 id="queue-title">Song requests</h2>
                        <p className="cd-card-sub">Wachtrij uit Twitch chat</p>
                      </div>
                    </div>
                    <ul className="cd-queue">
                      {requests.map((item) => {
                        const song = trackById(item.trackId);
                        return (
                          <li key={item.id} className="cd-request">
                            <div>
                              <strong>{song.title}</strong>
                              <small>
                                {song.artist} · {item.requester}
                              </small>
                            </div>
                            <span>{requestStatusLabel(item.status)}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </SpotlightCard>
                </div>
              ) : null}

              {view === "moderatie" ? (
                <SpotlightCard labelledBy="mod-title">
                  {badge("Animate UI")}
                  <div className="cd-card-head">
                    <div>
                      <h2 id="mod-title">
                        <ScrambleText text="Moderatie-engine" />
                      </h2>
                      <p className="cd-card-sub">Per regel: log-only, delete of timeout</p>
                    </div>
                  </div>
                  <div className="cd-rules">
                    {rules.map((rule) => (
                      <article key={rule.id} className="cd-rule">
                        <div>
                          <strong>{rule.name}</strong>
                          <p>{rule.hint}</p>
                        </div>
                        <Segmented
                          value={rule.action}
                          options={MOD_ACTIONS}
                          onChange={(action: ModAction) =>
                            setRules((current) => current.map((item) => (item.id === rule.id ? { ...item, action } : item)))
                          }
                          layoutId={`mod-${rule.id}`}
                          labelFor={modActionLabel}
                        />
                      </article>
                    ))}
                  </div>
                </SpotlightCard>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence>
            {detail ? (
              <motion.div className="cd-modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.div
                  className="cd-modal"
                  layoutId={"name" in detail ? `container-${detail.id}` : `event-${detail.id}`}
                  transition={reduce ? { duration: 0 } : SPRING}
                >
                  <button type="button" className="cd-icon-btn cd-modal-close" aria-label="Sluiten" onClick={() => setDetail(null)}>
                    <X size={16} aria-hidden="true" />
                  </button>
                  {"name" in detail ? (
                    <>
                      <p className="cd-kicker">{detail.role}</p>
                      <h2>{detail.name}</h2>
                      <p className="cd-card-sub">{detail.note}</p>
                      <Sparkline values={detail.spark} />
                      <p className="cd-mono">
                        CPU {detail.cpu}% · {detail.mem} · {detail.uptime}
                      </p>
                      <ul className="cd-logs">
                        {detail.logs.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="cd-kicker">{sourceLabel(detail.source)}</p>
                      <h2>{detail.title}</h2>
                      <p>{detail.detail}</p>
                    </>
                  )}
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </LayoutGroup>

        <footer className="cd-foot">
          <span>Voxxai Castle · command preview V3</span>
          <span>Mockdata · bestaande voxxai.dev routes onaangeroerd</span>
        </footer>
      </div>

      <MagnifyDock
        items={[
          ...DASH_VIEWS.map((item) => ({ id: item, label: viewLabel(item), icon: viewIcon(item) })),
          { id: "palette", label: "Command palette", icon: <Command size={18} aria-hidden="true" /> },
        ]}
        active={view}
        onSelect={(id) => {
          if (id === "palette") {
            setPaletteOpen(true);
            return;
          }
          const next = DASH_VIEWS.find((item) => item === id);
          if (next) setView(next);
        }}
      />

      <AnimatePresence>
        {paletteOpen ? (
          <motion.div className="cd-modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="cd-palette" initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              {badge("Libraries.dev")}
              <input
                autoFocus
                value={paletteQuery}
                onChange={(event) => setPaletteQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && paletteItems[0]) {
                    paletteItems[0].run();
                    setPaletteOpen(false);
                    setPaletteQuery("");
                  }
                }}
                placeholder="Zoek weergave of actie"
                aria-label="Commandopalet"
              />
              <ul>
                {paletteItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        item.run();
                        setPaletteOpen(false);
                        setPaletteQuery("");
                      }}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
