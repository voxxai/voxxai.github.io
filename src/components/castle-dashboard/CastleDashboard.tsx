"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Activity,
  MessageSquare,
  Pause,
  Play,
  Radio,
  RefreshCw,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import {
  CONTAINER_FILTERS,
  EVENT_FILTERS,
  INITIAL_CONTAINERS,
  INITIAL_EVENTS,
  PI_METRICS,
  SCENES,
  TRACKS,
  containerFilterLabel,
  eventFilterLabel,
  formatClock,
  healthLabel,
  nowStamp,
  relativeStamp,
  sourceLabel,
  type CastleEvent,
  type ContainerFilter,
  type EventFilter,
  type EventSource,
  type SceneName,
} from "@/data/dashboard-preview";
import "./dashboard.css";

const SPRING = { type: "spring" as const, stiffness: 420, damping: 34 };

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

function SpotlightCard({
  children,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy: string;
}) {
  const ref = useRef<HTMLElement>(null);

  function onMove(event: MouseEvent<HTMLElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <section ref={ref} className={`cd-card ${className}`} aria-labelledby={labelledBy} onMouseMove={onMove}>
      <span className="cd-card-spotlight" aria-hidden="true" />
      <span className="cd-card-border" aria-hidden="true" />
      <div className="cd-card-body">{children}</div>
    </section>
  );
}

function RippleButton({
  children,
  className = "",
  onClick,
  pressed,
  label,
  disabled,
}: {
  children: ReactNode;
  className?: string;
  onClick: () => void;
  pressed?: boolean;
  label?: string;
  disabled?: boolean;
}) {
  const reduce = useReducedMotion();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((current) => [...current, { id, x: event.clientX - rect.left, y: event.clientY - rect.top }]);
    window.setTimeout(() => {
      setRipples((current) => current.filter((item) => item.id !== id));
    }, 520);
  }

  return (
    <motion.button
      type="button"
      className={className}
      aria-pressed={pressed}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      onPointerDown={handlePointerDown}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="cd-ripple"
          style={{ left: ripple.x - 8, top: ripple.y - 8, width: 16, height: 16 }}
        />
      ))}
    </motion.button>
  );
}

function MetricRing({ value, label, display }: { value: number; label: string; display: string }) {
  const reduce = useReducedMotion();
  const radius = 30;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (Math.min(100, Math.max(0, value)) / 100) * circ;

  return (
    <article className="cd-metric">
      <div className="cd-ring" aria-hidden="true">
        <svg viewBox="0 0 74 74">
          <circle className="track" cx="37" cy="37" r={radius} />
          <motion.circle
            className="value"
            cx="37"
            cy="37"
            r={radius}
            strokeDasharray={circ}
            initial={reduce ? { strokeDashoffset: offset } : { strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={reduce ? { duration: 0 } : { duration: 0.9, ease: "easeOut" }}
          />
        </svg>
      </div>
      <span>{label}</span>
      <strong>{display}</strong>
    </article>
  );
}

export function CastleDashboard() {
  const reduce = useReducedMotion();
  const [isLive, setIsLive] = useState(true);
  const [scene, setScene] = useState<SceneName>("Main");
  const [micMuted, setMicMuted] = useState(false);
  const [queuePaused, setQueuePaused] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [containerFilter, setContainerFilter] = useState<ContainerFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState("zojuist");
  const [eventFilter, setEventFilter] = useState<EventFilter>("all");
  const [events, setEvents] = useState<CastleEvent[]>(INITIAL_EVENTS);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(42);
  const [volume, setVolume] = useState(72);

  const track = TRACKS[trackIndex];
  const ramPercent = Math.round((PI_METRICS.ramUsed / PI_METRICS.ramTotal) * 100);
  const tempPercent = Math.min(100, Math.round((PI_METRICS.cpuTemp / 80) * 100));

  const visibleContainers = useMemo(() => {
    if (containerFilter === "all") return INITIAL_CONTAINERS;
    return INITIAL_CONTAINERS.filter((item) => item.health === containerFilter);
  }, [containerFilter]);

  const visibleEvents = useMemo(() => {
    if (eventFilter === "all") return events;
    return events.filter((item) => item.source === eventFilter);
  }, [eventFilter, events]);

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
    if (!alertOpen) return;
    const timer = window.setTimeout(() => setAlertOpen(false), 3200);
    return () => window.clearTimeout(timer);
  }, [alertOpen]);

  function selectScene(next: SceneName) {
    setScene(next);
    setEvents((current) =>
      pushEvent(current, {
        source: "system",
        title: "OBS scene",
        detail: `Scene collection Voxxai Castle switched to ${next}.`,
      }),
    );
  }

  function toggleLive() {
    const next = !isLive;
    setIsLive(next);
    setEvents((eventsNow) =>
      pushEvent(eventsNow, {
        source: "twitch",
        title: next ? "De poort is open" : "De poort is dicht",
        detail: next ? "Stream preview set to LIVE." : "Stream preview set to OFFLINE.",
      }),
    );
  }

  function toggleMic() {
    const next = !micMuted;
    setMicMuted(next);
    setEvents((eventsNow) =>
      pushEvent(eventsNow, {
        source: "system",
        title: next ? "Mic muted" : "Mic live",
        detail: next ? "Broadcast mic muted from stream controls." : "Broadcast mic unmuted.",
      }),
    );
  }

  function triggerAlert() {
    setAlertOpen(true);
    setEvents((current) =>
      pushEvent(current, {
        source: "twitch",
        title: "Overlay alert",
        detail: "Test alert fired on the Castle overlay.",
      }),
    );
  }

  function toggleQueue() {
    const next = !queuePaused;
    setQueuePaused(next);
    setEvents((eventsNow) =>
      pushEvent(eventsNow, {
        source: "twitch",
        title: next ? "Kasteelmunt paused" : "Kasteelmunt resumed",
        detail: next ? "Channel point queue is paused." : "Channel point queue is accepting redemptions.",
      }),
    );
  }

  function refreshStack() {
    setRefreshing(true);
    window.setTimeout(() => {
      setRefreshing(false);
      setLastRefresh(nowStamp());
      setEvents((current) =>
        pushEvent(current, {
          source: "system",
          title: "Stack refresh",
          detail: "Preview health check completed for voxxai-srv-01.",
        }),
      );
    }, 650);
  }

  function skip(delta: number) {
    setTrackIndex((index) => (index + delta + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  }

  return (
    <div className="castle-dash" lang="nl">
      <div className="cd-shell">
        <header className="cd-top">
          <div className="cd-brand">
            <h1 className="cd-wordmark">
              Voxxai <span>Castle</span>
            </h1>
            <span className="cd-status-pill">
              <i className={`cd-dot${isLive ? " is-pulse" : ""}`} data-tone={isLive ? "live" : "offline"} />
              {isLive ? "De poort is open" : "De poort is dicht"}
            </span>
            <span className="cd-preview-tag">Preview</span>
          </div>
          <div className="cd-top-meta">
            <motion.button
              type="button"
              className="cd-live-switch"
              aria-pressed={isLive}
              onClick={toggleLive}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              <span className="cd-switch-track" aria-hidden="true">
                <span className="cd-switch-thumb" />
              </span>
              {isLive ? "Live" : "Offline"}
            </motion.button>
            <span className="cd-pill">
              Broadcaster <strong>voxxaii</strong>
            </span>
            <span className="cd-pill">
              <i className="cd-dot" data-tone="gold" />
              Pi <strong>voxxai-srv-01</strong>
            </span>
          </div>
        </header>

        <LayoutGroup>
          <div className="cd-bento">
            <div className="cd-col">
            <SpotlightCard labelledBy="stream-controls-title">
              <div className="cd-card-head">
                <div>
                  <h2 id="stream-controls-title">Stream controls</h2>
                  <p className="cd-card-sub">OBS · Voxxai Castle</p>
                </div>
              </div>
              <div className="cd-seg" role="group" aria-label="OBS scenes">
                {SCENES.map((item) => (
                  <motion.button
                    key={item}
                    type="button"
                    aria-pressed={scene === item}
                    onClick={() => selectScene(item)}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    {scene === item ? (
                      <motion.span className="cd-seg-pill" layoutId="scene-pill" transition={reduce ? { duration: 0 } : SPRING} />
                    ) : null}
                    {item}
                  </motion.button>
                ))}
              </div>
              <div className="cd-actions">
                <RippleButton className="cd-btn" pressed={micMuted} onClick={toggleMic}>
                  {micMuted ? "Unmute mic" : "Mute mic"}
                </RippleButton>
                <RippleButton className="cd-btn cd-btn-primary" onClick={triggerAlert}>
                  Overlay alert test
                </RippleButton>
                <RippleButton className="cd-btn" pressed={queuePaused} onClick={toggleQueue}>
                  {queuePaused ? "Resume Kasteelmunt" : "Pause Kasteelmunt"}
                </RippleButton>
              </div>
              <p className="cd-status-line">
                Active scene <strong>{scene}</strong>
                {" · "}
                Mic <strong>{micMuted ? "muted" : "open"}</strong>
                {" · "}
                Queue <strong>{queuePaused ? "paused" : "open"}</strong>
              </p>
              <AnimatePresence>
                {alertOpen ? (
                  <motion.div
                    className="cd-alert"
                    role="status"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  >
                    <strong>Overlay alert</strong>
                    <p>Test banner fired. The matching event just landed in the feed.</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </SpotlightCard>

            <SpotlightCard labelledBy="bots-title">
              <div className="cd-card-head">
                <div>
                  <h2 id="bots-title">Bots & stack</h2>
                  <p className="cd-card-sub">Six Docker containers on the Pi</p>
                </div>
                <div className="cd-toolbar">
                  {CONTAINER_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className="cd-chip"
                      aria-pressed={containerFilter === filter}
                      onClick={() => setContainerFilter(filter)}
                    >
                      {containerFilterLabel(filter)}
                    </button>
                  ))}
                  <RippleButton className="cd-btn" onClick={refreshStack} disabled={refreshing}>
                    <RefreshCw size={14} aria-hidden="true" />
                    {refreshing ? "Checking…" : "Refresh"}
                  </RippleButton>
                </div>
              </div>
              <div className="cd-rows">
                {visibleContainers.map((item) => {
                  const open = expandedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="cd-row"
                      aria-expanded={open}
                      onClick={() => setExpandedId(open ? null : item.id)}
                    >
                      <div className="cd-row-main">
                        <div>
                          <h3>{item.name}</h3>
                          <p>
                            {item.role} · {item.uptime}
                          </p>
                        </div>
                        <span className="cd-health" data-health={item.health}>
                          <i className="cd-dot" data-tone={item.health === "running" ? "gold" : "idle"} />
                          {healthLabel(item.health)}
                        </span>
                      </div>
                      <AnimatePresence initial={false}>
                        {open ? (
                          <motion.div
                            className="cd-row-extra"
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          >
                            {item.note}
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
              {visibleContainers.length === 0 ? <p className="cd-empty">Geen containers in dit filter.</p> : null}
              <p className="cd-status-line">
                Last preview check <strong className="cd-mono">{lastRefresh}</strong>
              </p>
            </SpotlightCard>
            </div>

            <div className="cd-col">
            <SpotlightCard labelledBy="pi-metrics-title">
              <div className="cd-card-head">
                <div>
                  <h2 id="pi-metrics-title">Pi 5 metrics</h2>
                  <p className="cd-card-sub">voxxai-srv-01 · preview telemetry</p>
                </div>
                <span className="cd-pill">
                  <i className="cd-dot is-pulse" data-tone="live" />
                  Healthy
                </span>
              </div>
              <div className="cd-metrics">
                <MetricRing value={tempPercent} label="CPU temp" display={`${PI_METRICS.cpuTemp.toFixed(1)} °C`} />
                <MetricRing
                  value={ramPercent}
                  label="RAM"
                  display={`${PI_METRICS.ramUsed.toFixed(1)} / ${PI_METRICS.ramTotal.toFixed(1)} GB`}
                />
                <MetricRing
                  value={PI_METRICS.diskPercent}
                  label={`Disk / · ${PI_METRICS.diskPercent}%`}
                  display={`${PI_METRICS.diskUsed} / ${PI_METRICS.diskTotal} GB`}
                />
                <article className="cd-backup">
                  <span>Auto-deploy / backup</span>
                  <p>
                    Nightly jobs armed: {PI_METRICS.postgresBackup} dump, then {PI_METRICS.gdriveBackup} offsite copy.
                    Last auto-deploy completed cleanly.
                  </p>
                </article>
              </div>
            </SpotlightCard>

            <SpotlightCard labelledBy="player-title">
              <div className="cd-card-head">
                <div>
                  <h2 id="player-title">Vox Intro</h2>
                  <p className="cd-card-sub">Hardstyle preview queue · no live audio</p>
                </div>
              </div>
              <div className="cd-player">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={track.id}
                    className="cd-now"
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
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
                  </motion.div>
                </AnimatePresence>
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
                  <RippleButton className="cd-icon-btn" label="Previous track" onClick={() => skip(-1)}>
                    <SkipBack size={16} aria-hidden="true" />
                  </RippleButton>
                  <RippleButton
                    className="cd-btn cd-btn-primary"
                    pressed={playing}
                    onClick={() => setPlaying((current) => !current)}
                  >
                    {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                    {playing ? "Pause" : "Play"}
                  </RippleButton>
                  <RippleButton className="cd-icon-btn" label="Next track" onClick={() => skip(1)}>
                    <SkipForward size={16} aria-hidden="true" />
                  </RippleButton>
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
                <ol className="cd-queue">
                  {TRACKS.map((item, index) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="cd-track"
                        aria-current={index === trackIndex}
                        onClick={() => {
                          setTrackIndex(index);
                          setElapsed(0);
                        }}
                      >
                        <span className="cd-mono">{String(index + 1).padStart(2, "0")}</span>
                        <span>
                          <b>{item.title}</b>
                          <small>{item.artist}</small>
                        </span>
                        <span>{formatClock(item.duration)}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </SpotlightCard>
            </div>
          </div>

          <SpotlightCard labelledBy="events-title" className="cd-feed">
            <div className="cd-card-head">
              <div>
                <h2 id="events-title">Recent events</h2>
                <p className="cd-card-sub">Filter the Castle feed, or fire a test from stream controls</p>
              </div>
              <div className="cd-seg" role="group" aria-label="Event filters">
                {EVENT_FILTERS.map((filter) => (
                  <motion.button
                    key={filter}
                    type="button"
                    aria-pressed={eventFilter === filter}
                    onClick={() => setEventFilter(filter)}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                  >
                    {eventFilter === filter ? (
                      <motion.span className="cd-seg-pill" layoutId="event-pill" transition={reduce ? { duration: 0 } : SPRING} />
                    ) : null}
                    {eventFilterLabel(filter)}
                  </motion.button>
                ))}
              </div>
            </div>
            <ul className="cd-events">
              <AnimatePresence initial={false}>
                {visibleEvents.map((item) => (
                  <motion.li
                    key={item.id}
                    className="cd-event"
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: 8 }}
                    transition={reduce ? { duration: 0 } : SPRING}
                  >
                    <span className="cd-badge" data-source={item.source} aria-label={sourceLabel(item.source)}>
                      {sourceIcon(item.source)}
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.detail}</p>
                    </div>
                    <time dateTime={item.at}>{relativeStamp(item.minutesAgo)}</time>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            {visibleEvents.length === 0 ? <p className="cd-empty">Geen events in dit filter.</p> : null}
          </SpotlightCard>
        </LayoutGroup>

        <footer className="cd-foot">
          <span>Voxxai Castle · command preview</span>
          <span>Client-side mock state · existing voxxai.dev routes unchanged</span>
        </footer>
      </div>
    </div>
  );
}
