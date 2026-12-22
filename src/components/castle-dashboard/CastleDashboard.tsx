"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Pause,
  Play,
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
  sourceLabel,
  type CastleEvent,
  type ContainerFilter,
  type EventFilter,
  type SceneName,
} from "@/data/dashboard-preview";
import "./dashboard.css";

function pushEvent(events: CastleEvent[], next: Omit<CastleEvent, "id" | "at">): CastleEvent[] {
  return [{ ...next, id: `evt-${Date.now()}-${events.length}`, at: nowStamp() }, ...events].slice(0, 40);
}

export function CastleDashboard() {
  const [isLive, setIsLive] = useState(true);
  const [scene, setScene] = useState<SceneName>("Main");
  const [micMuted, setMicMuted] = useState(false);
  const [queuePaused, setQueuePaused] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [containerFilter, setContainerFilter] = useState<ContainerFilter>("all");
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState("just now");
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
      <div className="cd-accent" aria-hidden="true" />
      <div className="cd-shell">
        <header className="cd-top">
          <div className="cd-brand">
            <h1 className="cd-wordmark">
              Voxxai <span>Castle</span>
            </h1>
            <p className="cd-kicker">{isLive ? "De poort is open" : "De poort is dicht"}</p>
            <span className="cd-preview-tag">Preview · mock data</span>
          </div>
          <div className="cd-top-meta">
            <button
              type="button"
              className="cd-toggle"
              aria-pressed={isLive}
              onClick={toggleLive}
            >
              <i className="cd-dot" data-tone={isLive ? "live" : "offline"} />
              {isLive ? "Live" : "Offline"}
            </button>
            <span className="cd-pill">
              Broadcaster <strong>voxxaii</strong>
            </span>
            <span className="cd-pill">
              <i className="cd-dot" data-tone="gold" />
              Pi <strong>voxxai-srv-01</strong>
            </span>
          </div>
        </header>

        <div className="cd-grid">
          <section className="cd-panel" aria-labelledby="stream-controls-title">
            <div className="cd-panel-head">
              <div>
                <h2 id="stream-controls-title">Stream controls</h2>
                <p className="cd-panel-sub">OBS · scene collection Voxxai Castle</p>
              </div>
            </div>
            <div className="cd-scenes" role="group" aria-label="OBS scenes">
              {SCENES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="cd-scene"
                  aria-pressed={scene === item}
                  onClick={() => selectScene(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="cd-actions">
              <button type="button" className="cd-btn" aria-pressed={micMuted} onClick={toggleMic}>
                {micMuted ? "Unmute mic" : "Mute mic"}
              </button>
              <button type="button" className="cd-btn cd-btn-primary" onClick={triggerAlert}>
                Overlay alert test
              </button>
              <button type="button" className="cd-btn" aria-pressed={queuePaused} onClick={toggleQueue}>
                {queuePaused ? "Resume Kasteelmunt" : "Pause Kasteelmunt"}
              </button>
            </div>
            <p className="cd-status-line">
              Active scene <strong>{scene}</strong>
              {" · "}
              Mic <strong>{micMuted ? "muted" : "open"}</strong>
              {" · "}
              Queue <strong>{queuePaused ? "paused" : "open"}</strong>
            </p>
            {alertOpen ? (
              <div className="cd-alert" role="status">
                <strong>Overlay alert</strong>
                <p>Test banner fired. Check the event feed for the matching entry.</p>
              </div>
            ) : null}
          </section>

          <section className="cd-panel" aria-labelledby="pi-metrics-title">
            <div className="cd-panel-head">
              <div>
                <h2 id="pi-metrics-title">Pi 5 metrics</h2>
                <p className="cd-panel-sub">voxxai-srv-01 · preview telemetry</p>
              </div>
            </div>
            <div className="cd-metrics">
              <article className="cd-metric">
                <span>CPU temp</span>
                <strong>{PI_METRICS.cpuTemp.toFixed(1)} °C</strong>
                <div className="cd-bar" aria-hidden="true">
                  <i style={{ width: `${tempPercent}%` }} />
                </div>
              </article>
              <article className="cd-metric">
                <span>RAM</span>
                <strong>
                  {PI_METRICS.ramUsed.toFixed(1)} / {PI_METRICS.ramTotal.toFixed(1)} GB
                </strong>
                <div className="cd-bar" aria-hidden="true">
                  <i style={{ width: `${ramPercent}%` }} />
                </div>
              </article>
              <article className="cd-metric">
                <span>Disk /</span>
                <strong>
                  {PI_METRICS.diskUsed} / {PI_METRICS.diskTotal} GB
                </strong>
                <div className="cd-bar" aria-hidden="true">
                  <i style={{ width: `${PI_METRICS.diskPercent}%` }} />
                </div>
              </article>
              <article className="cd-metric">
                <span>Disk used</span>
                <strong>{PI_METRICS.diskPercent}%</strong>
                <div className="cd-bar" aria-hidden="true">
                  <i style={{ width: `${PI_METRICS.diskPercent}%` }} />
                </div>
              </article>
              <article className="cd-metric cd-backup">
                <span>Auto-deploy / backup</span>
                <p>
                  Nightly jobs armed: {PI_METRICS.postgresBackup} dump, then {PI_METRICS.gdriveBackup} offsite copy.
                  Last auto-deploy completed cleanly.
                </p>
              </article>
            </div>
          </section>

          <section className="cd-panel" aria-labelledby="bots-title">
            <div className="cd-panel-head">
              <div>
                <h2 id="bots-title">Bots & stack</h2>
                <p className="cd-panel-sub">Six Docker containers on the Pi</p>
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
                <button type="button" className="cd-btn" onClick={refreshStack} disabled={refreshing}>
                  <RefreshCw size={14} aria-hidden="true" />
                  {refreshing ? "Checking…" : "Refresh"}
                </button>
              </div>
            </div>
            <div className="cd-containers">
              {visibleContainers.map((item) => (
                <article key={item.id} className="cd-container">
                  <header>
                    <h3>{item.name}</h3>
                    <span className="cd-health" data-health={item.health}>
                      <i className="cd-dot" data-tone={item.health === "running" ? "gold" : "idle"} />
                      {healthLabel(item.health)}
                    </span>
                  </header>
                  <p>
                    {item.role} · uptime {item.uptime}
                  </p>
                  <small>{item.note}</small>
                </article>
              ))}
            </div>
            {visibleContainers.length === 0 ? <p className="cd-empty">No containers in this filter.</p> : null}
            <p className="cd-status-line">
              Last preview check <strong>{lastRefresh}</strong>
            </p>
          </section>

          <section className="cd-panel" aria-labelledby="player-title">
            <div className="cd-panel-head">
              <div>
                <h2 id="player-title">Hardstyle player</h2>
                <p className="cd-panel-sub">Vox Intro · preview queue, no live audio</p>
              </div>
            </div>
            <div className="cd-player-now">
              <strong>{track.title}</strong>
              <span>
                {track.artist} · {track.album}
              </span>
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
              <button type="button" className="cd-btn" onClick={() => skip(-1)} aria-label="Previous track">
                <SkipBack size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="cd-btn cd-btn-primary"
                onClick={() => setPlaying((current) => !current)}
                aria-pressed={playing}
              >
                {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button type="button" className="cd-btn" onClick={() => skip(1)} aria-label="Next track">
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
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      <b>{item.title}</b>
                      <small>{item.artist}</small>
                    </span>
                    <span>{formatClock(item.duration)}</span>
                  </button>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="cd-panel cd-feed" aria-labelledby="events-title">
          <div className="cd-panel-head">
            <div>
              <h2 id="events-title">Recent events</h2>
              <p className="cd-panel-sub">Filter the Castle feed, or fire a test from stream controls</p>
            </div>
            <div className="cd-toolbar" role="group" aria-label="Event filters">
              {EVENT_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className="cd-chip"
                  aria-pressed={eventFilter === filter}
                  onClick={() => setEventFilter(filter)}
                >
                  {eventFilterLabel(filter)}
                </button>
              ))}
            </div>
          </div>
          <ul className="cd-events">
            {visibleEvents.map((item) => (
              <li key={item.id} className="cd-event">
                <span className="cd-source" data-source={item.source}>
                  {sourceLabel(item.source)}
                </span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
                <time>{item.at}</time>
              </li>
            ))}
          </ul>
          {visibleEvents.length === 0 ? <p className="cd-empty">No events in this filter.</p> : null}
        </section>

        <footer className="cd-foot">
          <span>Voxxai Castle · command preview</span>
          <span>Client-side mock state · existing voxxai.dev routes unchanged</span>
        </footer>
      </div>
    </div>
  );
}
