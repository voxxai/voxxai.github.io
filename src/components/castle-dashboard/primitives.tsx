"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { LibSource } from "@/data/dashboard-preview";

export const SPRING = { type: "spring" as const, stiffness: 420, damping: 34 };

export function InspectorBadge({ source, on }: { source: LibSource; on: boolean }) {
  if (!on) return null;
  return <span className="cd-insp">{source}</span>;
}

export function ShinyText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`cd-shiny ${className}`}>{children}</span>;
}

export function ScrambleText({ text, className = "" }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (reduce) return;
    const glyphs = "VOXXAICASTLE0123456789";
    let frame = 0;
    const total = 14;
    const timer = window.setInterval(() => {
      frame += 1;
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < (frame / total) * text.length) return text[index];
            return glyphs[(frame + index) % glyphs.length];
          })
          .join(""),
      );
      if (frame >= total) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 28);
    return () => window.clearInterval(timer);
  }, [reduce, text]);

  return <span className={className}>{reduce ? text : display}</span>;
}

export function Odometer({ value, pad = 1 }: { value: number; pad?: number }) {
  const reduce = useReducedMotion();
  const digits = String(Math.max(0, Math.round(value))).padStart(pad, "0").split("");
  return (
    <span className="cd-odo" aria-label={String(Math.round(value))}>
      {digits.map((digit, index) => (
        <span key={`${digits.length}-${index}`} className="cd-odo-digit">
          <motion.span
            className="cd-odo-strip"
            animate={{ y: `-${Number(digit)}em` }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 28 }}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n}>{n}</span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Sparkline({ values, tone = "red" }: { values: number[]; tone?: "red" | "gold" }) {
  const width = 160;
  const height = 42;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);
  const points = values.map((value, index) => {
    const x = (index / Math.max(values.length - 1, 1)) * width;
    const y = height - ((value - min) / span) * (height - 6) - 3;
    return `${x},${y}`;
  });
  const line = points.join(" ");
  const area = `0,${height} ${line} ${width},${height}`;
  const stroke = tone === "gold" ? "#e8b84a" : "#ff1f3d";
  return (
    <svg className="cd-spark" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polygon points={area} fill={tone === "gold" ? "rgba(232,184,74,0.16)" : "rgba(255,31,61,0.16)"} />
      <polyline points={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function PulseDot({ tone = "live" }: { tone?: "live" | "gold" | "idle" }) {
  return (
    <span className="cd-pulse" data-tone={tone}>
      <i />
      <i />
    </span>
  );
}

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const id = useId();
  return (
    <span className="cd-tip">
      <span aria-describedby={id}>{children}</span>
      <span className="cd-tip-bubble" id={id} role="tooltip">
        {label}
      </span>
    </span>
  );
}

export function SpotlightCard({
  children,
  className = "",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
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

export function BeamBorder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`cd-beam ${className}`}>
      <span className="cd-beam-orbit" aria-hidden="true" />
      <div className="cd-beam-inner">{children}</div>
    </div>
  );
}

export function TiltHero({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 12);
    rx.set((0.5 - py) * 10);
    ref.current.style.setProperty("--sheen-x", `${px * 100}%`);
    ref.current.style.setProperty("--sheen-y", `${py * 100}%`);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="cd-tilt"
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span className="cd-tilt-sheen" aria-hidden="true" />
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  pressed,
  label,
}: {
  children: ReactNode;
  className?: string;
  onClick: () => void;
  pressed?: boolean;
  label?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });

  function onMove(event: MouseEvent<HTMLButtonElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.28);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      type="button"
      className={className}
      aria-pressed={pressed}
      aria-label={label}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduce ? undefined : { x, y }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

export function ClickSparks() {
  const reduce = useReducedMotion();
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; dx: number; dy: number; gold: boolean }[]>([]);

  useEffect(() => {
    if (reduce) return;
    function onPointer(event: globalThis.PointerEvent) {
      const id = Date.now();
      const next = Array.from({ length: 7 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 7;
        return {
          id: id + index,
          x: event.clientX,
          y: event.clientY,
          dx: Math.cos(angle) * (18 + (index % 3) * 8),
          dy: Math.sin(angle) * (18 + (index % 3) * 8),
          gold: index % 2 === 0,
        };
      });
      setSparks((current) => [...current.slice(-28), ...next]);
      window.setTimeout(() => {
        setSparks((current) => current.filter((spark) => spark.id < id));
      }, 520);
    }
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [reduce]);

  if (reduce) return null;
  return (
    <div className="cd-sparks" aria-hidden="true">
      {sparks.map((spark) => (
        <motion.i
          key={spark.id}
          className={spark.gold ? "is-gold" : "is-red"}
          initial={{ opacity: 1, x: spark.x, y: spark.y, scale: 1 }}
          animate={{ opacity: 0, x: spark.x + spark.dx, y: spark.y + spark.dy, scale: 0.2 }}
          transition={{ duration: 0.48, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export function SpringSwitch({
  checked,
  onToggle,
  label,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
}) {
  const reduce = useReducedMotion();
  return (
    <button type="button" className="cd-switch" aria-pressed={checked} onClick={onToggle}>
      <span>{label}</span>
      <span className="cd-switch-track">
        <motion.span
          className="cd-switch-thumb"
          animate={{ x: checked ? 16 : 0 }}
          transition={reduce ? { duration: 0 } : SPRING}
        />
      </span>
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  layoutId,
  labelFor,
}: {
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
  layoutId: string;
  labelFor: (value: T) => string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="cd-seg" role="group">
      {options.map((option) => (
        <motion.button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          whileTap={reduce ? undefined : { scale: 0.97 }}
        >
          {value === option ? (
            <motion.span className="cd-seg-pill" layoutId={layoutId} transition={reduce ? { duration: 0 } : SPRING} />
          ) : null}
          {labelFor(option)}
        </motion.button>
      ))}
    </div>
  );
}

export function MagnifyDock({
  items,
  active,
  onSelect,
}: {
  items: { id: string; label: string; icon: ReactNode }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(9999);

  return (
    <nav
      className="cd-dock"
      aria-label="Dashboard weergaven"
      onMouseMove={(event) => mouseX.set(event.clientX)}
      onMouseLeave={() => mouseX.set(9999)}
    >
      {items.map((item) => (
        <DockIcon
          key={item.id}
          item={item}
          active={active === item.id}
          mouseX={mouseX}
          reduce={Boolean(reduce)}
          onSelect={onSelect}
        />
      ))}
    </nav>
  );
}

function DockIcon({
  item,
  active,
  mouseX,
  reduce,
  onSelect,
}: {
  item: { id: string; label: string; icon: ReactNode };
  active: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  reduce: boolean;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const scale = useSpring(1, { stiffness: 320, damping: 22 });

  useEffect(() => {
    if (reduce) return;
    return mouseX.on("change", (value) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const dist = Math.abs(value - (rect.left + rect.width / 2));
      scale.set(dist > 120 ? 1 : 1 + (1 - dist / 120) * 0.38);
    });
  }, [mouseX, reduce, scale]);

  return (
    <Tooltip label={item.label}>
      <motion.button
        ref={ref}
        type="button"
        className="cd-dock-btn"
        aria-current={active ? "page" : undefined}
        aria-label={item.label}
        style={reduce ? undefined : { scale }}
        onClick={() => onSelect(item.id)}
      >
        {item.icon}
      </motion.button>
    </Tooltip>
  );
}

export function EmberField() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="cd-embers" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <i key={index} style={{ left: `${6 + index * 6.4}%`, animationDelay: `${index * 0.45}s` }} />
      ))}
    </div>
  );
}

