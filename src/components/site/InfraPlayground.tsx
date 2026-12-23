"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/site/LanguageProvider";
import { ScrambleText } from "@/components/site/primitives";

const NODE_IDS = [
  "twitch",
  "discord",
  "remote",
  "twitchBot",
  "discordBot",
  "dashboard",
  "postgres",
  "tailscale",
  "overlays",
  "obs",
  "streamPc",
] as const;

type NodeId = (typeof NODE_IDS)[number];
type ScenarioId = "twitchSub" | "discord" | "wol" | "overlay";

const EDGES: { id: string; from: NodeId; to: NodeId }[] = [
  { id: "twitch-bot", from: "twitch", to: "twitchBot" },
  { id: "discord-bot", from: "discord", to: "discordBot" },
  { id: "twitch-db", from: "twitchBot", to: "postgres" },
  { id: "twitch-dash", from: "twitchBot", to: "dashboard" },
  { id: "discord-db", from: "discordBot", to: "postgres" },
  { id: "remote-tail", from: "remote", to: "tailscale" },
  { id: "tail-dash", from: "tailscale", to: "dashboard" },
  { id: "tail-pc", from: "tailscale", to: "streamPc" },
  { id: "dash-overlays", from: "dashboard", to: "overlays" },
  { id: "overlays-obs", from: "overlays", to: "obs" },
];

const SCENARIOS: Record<
  ScenarioId,
  { tone: "red" | "gold" | "ember"; hops: { from: NodeId; to: NodeId; edge: string }[]; pulse: NodeId }
> = {
  twitchSub: {
    tone: "red",
    pulse: "obs",
    hops: [
      { from: "twitch", to: "twitchBot", edge: "twitch-bot" },
      { from: "twitchBot", to: "postgres", edge: "twitch-db" },
      { from: "twitchBot", to: "dashboard", edge: "twitch-dash" },
      { from: "dashboard", to: "overlays", edge: "dash-overlays" },
      { from: "overlays", to: "obs", edge: "overlays-obs" },
    ],
  },
  discord: {
    tone: "gold",
    pulse: "discord",
    hops: [
      { from: "discord", to: "discordBot", edge: "discord-bot" },
      { from: "discordBot", to: "postgres", edge: "discord-db" },
      { from: "postgres", to: "discordBot", edge: "discord-db" },
      { from: "discordBot", to: "discord", edge: "discord-bot" },
    ],
  },
  wol: {
    tone: "ember",
    pulse: "streamPc",
    hops: [
      { from: "remote", to: "tailscale", edge: "remote-tail" },
      { from: "tailscale", to: "streamPc", edge: "tail-pc" },
    ],
  },
  overlay: {
    tone: "red",
    pulse: "obs",
    hops: [
      { from: "twitch", to: "twitchBot", edge: "twitch-bot" },
      { from: "twitchBot", to: "dashboard", edge: "twitch-dash" },
      { from: "dashboard", to: "overlays", edge: "dash-overlays" },
      { from: "overlays", to: "obs", edge: "overlays-obs" },
    ],
  },
};

type Wire = { id: string; d: string };

function curve(
  from: { x: number; y: number; left: number; right: number },
  to: { x: number; y: number; left: number; right: number },
) {
  if (Math.abs(from.x - to.x) < 36) {
    const side = Math.min(from.left, to.left) - 12;
    return `M ${from.left} ${from.y} C ${side} ${from.y}, ${side} ${to.y}, ${to.left} ${to.y}`;
  }
  const startX = from.x < to.x ? from.right : from.left;
  const endX = from.x < to.x ? to.left : to.right;
  const cx = (startX + endX) / 2;
  return `M ${startX} ${from.y} C ${cx} ${from.y}, ${cx} ${to.y}, ${endX} ${to.y}`;
}

export function InfraPlayground({ motionEnabled }: { motionEnabled: boolean }) {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const frameRef = useRef(0);
  const runRef = useRef(0);
  const playedDemo = useRef(false);
  const [wires, setWires] = useState<Wire[]>([]);
  const [scenario, setScenario] = useState<ScenarioId | null>(null);
  const [activeNodes, setActiveNodes] = useState<NodeId[]>([]);
  const [activeEdges, setActiveEdges] = useState<string[]>([]);
  const [traceStep, setTraceStep] = useState(0);
  const [pulse, setPulse] = useState<NodeId | null>(null);
  const [focusNode, setFocusNode] = useState<NodeId | null>(null);
  const [orb, setOrb] = useState<{ x: number; y: number; tone: "red" | "gold" | "ember" } | null>(null);

  const nodeCopy = useMemo(() => {
    return Object.fromEntries(t.infraNodes.map((node) => [node.id, node])) as Record<
      NodeId,
      (typeof t.infraNodes)[number]
    >;
  }, [t]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const box = stage.getBoundingClientRect();
      const next: Wire[] = [];
      for (const edge of EDGES) {
        const from = stage.querySelector(`[data-node="${edge.from}"]`)?.getBoundingClientRect();
        const to = stage.querySelector(`[data-node="${edge.to}"]`)?.getBoundingClientRect();
        if (!from || !to) continue;
        next.push({
          id: edge.id,
          d: curve(
            {
              x: from.left + from.width / 2 - box.left,
              y: from.top + from.height / 2 - box.top,
              left: from.left - box.left,
              right: from.right - box.left,
            },
            {
              x: to.left + to.width / 2 - box.left,
              y: to.top + to.height / 2 - box.top,
              left: to.left - box.left,
              right: to.right - box.left,
            },
          ),
        });
      }
      setWires(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [t]);

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  function stopRun() {
    runRef.current += 1;
    cancelAnimationFrame(frameRef.current);
    setOrb(null);
  }

  function traceCount(id: ScenarioId) {
    return t.infraScenarios.find((item) => item.id === id)?.trace.length ?? SCENARIOS[id].hops.length;
  }

  function showStatic(id: ScenarioId) {
    const flow = SCENARIOS[id];
    const nodes = new Set<NodeId>();
    flow.hops.forEach((hop) => {
      nodes.add(hop.from);
      nodes.add(hop.to);
    });
    setActiveNodes(Array.from(nodes));
    setActiveEdges(Array.from(new Set(flow.hops.map((hop) => hop.edge))));
    setTraceStep(traceCount(id));
    setPulse(flow.pulse);
    setOrb(null);
  }

  function play(id: ScenarioId) {
    stopRun();
    setScenario(id);
    setPulse(null);
    setTraceStep(0);
    setActiveNodes([]);
    setActiveEdges([]);

    if (!motionEnabled) {
      showStatic(id);
      return;
    }

    const flow = SCENARIOS[id];
    const steps = traceCount(id);
    const startsLit = steps === flow.hops.length + 1;
    const runId = runRef.current;
    let hopIndex = 0;
    if (startsLit) setTraceStep(1);

    const runHop = () => {
      if (runRef.current !== runId) return;
      const hop = flow.hops[hopIndex];
      if (!hop) {
        setTraceStep(steps);
        setPulse(flow.pulse);
        setOrb(null);
        return;
      }
      const path = pathRefs.current[hop.edge];
      if (!path) {
        frameRef.current = requestAnimationFrame(runHop);
        return;
      }
      const reverse = hop.from !== EDGES.find((edge) => edge.id === hop.edge)?.from;
      const length = path.getTotalLength();
      const started = performance.now();
      const duration = 620;
      setActiveNodes((current) => (current.includes(hop.from) ? current : [...current, hop.from]));
      setActiveEdges((current) => (current.includes(hop.edge) ? current : [...current, hop.edge]));

      const tick = (now: number) => {
        if (runRef.current !== runId) return;
        const progress = Math.min(1, (now - started) / duration);
        const point = path.getPointAtLength(reverse ? length * (1 - progress) : length * progress);
        setOrb({ x: point.x, y: point.y, tone: flow.tone });
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
          return;
        }
        setActiveNodes((current) => (current.includes(hop.to) ? current : [...current, hop.to]));
        hopIndex += 1;
        setTraceStep(startsLit ? hopIndex + 1 : hopIndex);
        runHop();
      };
      frameRef.current = requestAnimationFrame(tick);
    };

    runHop();
  }

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || playedDemo.current) return;
        playedDemo.current = true;
        play("twitchSub");
      },
      { threshold: 0.45 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
    // The demo should start once when the diagram first enters view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motionEnabled]);

  const trace = scenario ? t.infraScenarios.find((item) => item.id === scenario)?.trace ?? [] : [];

  return (
    <div className="vx-play">
      <div className="vx-play-scenarios" role="group" aria-label={t.infraScenarioGroup}>
        {t.infraScenarios.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`vx-chip${scenario === item.id ? " is-on" : ""}`}
            aria-pressed={scenario === item.id}
            onClick={() => play(item.id)}
          >
            <ScrambleText text={item.label} enabled={motionEnabled} />
          </button>
        ))}
        <button
          type="button"
          className="vx-chip"
          onClick={() => {
            stopRun();
            setScenario(null);
            setActiveNodes([]);
            setActiveEdges([]);
            setTraceStep(0);
            setPulse(null);
          }}
        >
          <ScrambleText text={t.infraClear} enabled={motionEnabled} />
        </button>
      </div>
      <p className="vx-note">
        <ScrambleText text={scenario ? t.infraReplayHint : t.infraPrompt} enabled={motionEnabled} />
      </p>

      <div className="vx-play-stage" ref={stageRef}>
        <svg className="vx-play-wires" aria-hidden="true">
          {wires.map((wire) => (
            <path
              key={wire.id}
              ref={(node) => {
                pathRefs.current[wire.id] = node;
              }}
              d={wire.d}
              className={activeEdges.includes(wire.id) ? "is-active" : undefined}
            />
          ))}
          {orb ? (
            <g className={`vx-play-orb is-${orb.tone}`}>
              <circle cx={orb.x} cy={orb.y} r="11" className="vx-play-halo" />
              <circle cx={orb.x} cy={orb.y} r="5" className="vx-play-core" />
            </g>
          ) : null}
        </svg>

        <div className="vx-play-col">
          <p className="vx-card-kicker"><ScrambleText text={t.infraColTriggers} enabled={motionEnabled} /></p>
          {(["twitch", "discord", "remote"] as NodeId[]).map((id) => (
            <NodeButton
              key={id}
              id={id}
              title={nodeCopy[id].title}
              sub={nodeCopy[id].sub}
              active={activeNodes.includes(id)}
              pulse={pulse === id}
              onFocus={() => setFocusNode(id)}
              scramble={motionEnabled}
            />
          ))}
        </div>

        <div className="vx-play-pi">
          <p className="vx-card-kicker"><ScrambleText text={t.infraGroup} enabled={motionEnabled} /></p>
          {(["twitchBot", "discordBot", "dashboard", "postgres", "tailscale"] as NodeId[]).map((id) => (
            <NodeButton
              key={id}
              id={id}
              title={nodeCopy[id].title}
              sub={nodeCopy[id].sub}
              active={activeNodes.includes(id)}
              pulse={pulse === id}
              onFocus={() => setFocusNode(id)}
              scramble={motionEnabled}
            />
          ))}
        </div>

        <div className="vx-play-pc">
          <p className="vx-card-kicker"><ScrambleText text={t.infraColLocal} enabled={motionEnabled} /></p>
          <NodeButton
            id="streamPc"
            title={nodeCopy.streamPc.title}
            sub={nodeCopy.streamPc.sub}
            active={activeNodes.includes("streamPc")}
            pulse={pulse === "streamPc"}
            onFocus={() => setFocusNode("streamPc")}
            scramble={motionEnabled}
          />
          {(["overlays", "obs"] as NodeId[]).map((id) => (
            <NodeButton
              key={id}
              id={id}
              title={nodeCopy[id].title}
              sub={nodeCopy[id].sub}
              active={activeNodes.includes(id)}
              pulse={pulse === id}
              onFocus={() => setFocusNode(id)}
              scramble={motionEnabled}
            />
          ))}
        </div>
      </div>

      <p className="vx-play-role" role="status">
        <ScrambleText text={focusNode ? nodeCopy[focusNode].role : t.infraNodeHint} enabled={motionEnabled} />
      </p>

      <ol className="vx-play-trace" aria-live="polite">
        {(trace.length ? trace : [t.infraPrompt]).map((step, index) => (
          <li key={step} className={trace.length && index < traceStep ? "is-done" : undefined}>
            {trace.length ? `${index + 1}. ` : null}
            <ScrambleText text={step} enabled={motionEnabled} />
          </li>
        ))}
      </ol>
    </div>
  );
}

function NodeButton({
  id,
  title,
  sub,
  active,
  pulse,
  onFocus,
  scramble,
}: {
  id: NodeId;
  title: string;
  sub: string;
  active: boolean;
  pulse: boolean;
  onFocus: () => void;
  scramble: boolean;
}) {
  return (
    <button
      type="button"
      className={`vx-play-node${active ? " is-active" : ""}${pulse ? " is-pulse" : ""}`}
      data-node={id}
      onMouseEnter={onFocus}
      onFocus={onFocus}
      onClick={onFocus}
    >
      <strong><ScrambleText text={title} enabled={scramble} /></strong>
      <span><ScrambleText text={sub} enabled={scramble} /></span>
    </button>
  );
}
