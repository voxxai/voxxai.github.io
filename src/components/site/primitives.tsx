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

export const SPRING = { type: "spring" as const, stiffness: 420, damping: 34 };

export function ShinyText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`vx-shiny ${className}`}>{children}</span>;
}

export function ScrambleText({
  text,
  className = "",
  enabled = true,
}: {
  text: string;
  className?: string;
  enabled?: boolean;
}) {
  const reduce = useReducedMotion();
  const motionOn = enabled && !reduce;
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!motionOn) return;
    const glyphs = "VOXXAICASTLE0123456789";
    let frame = 0;
    const total = 12;
    const tick = () => {
      frame += 1;
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "." || char === ",") return char;
            if (index < (frame / total) * text.length) return text[index];
            return glyphs[(frame + index) % glyphs.length];
          })
          .join(""),
      );
      if (frame >= total) window.clearInterval(timer);
    };
    const timer = window.setInterval(tick, 24);
    const start = window.setTimeout(tick, 0);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(start);
    };
  }, [motionOn, text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{motionOn ? display : text}</span>
    </span>
  );
}

export function PulseDot({ tone = "live" }: { tone?: "live" | "gold" | "idle" }) {
  return (
    <span className="vx-pulse" data-tone={tone}>
      <i />
      <i />
    </span>
  );
}

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const id = useId();
  return (
    <span className="vx-tip">
      <span aria-describedby={id}>{children}</span>
      <span className="vx-tip-bubble" id={id} role="tooltip">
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
    <article ref={ref} className={`vx-card ${className}`} aria-labelledby={labelledBy} onMouseMove={onMove}>
      <span className="vx-card-spotlight" aria-hidden="true" />
      <span className="vx-card-border" aria-hidden="true" />
      <div className="vx-card-body">{children}</div>
    </article>
  );
}

export function BeamBorder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`vx-beam ${className}`}>
      <span className="vx-beam-orbit" aria-hidden="true" />
      <div className="vx-beam-inner">{children}</div>
    </div>
  );
}

export function TiltHero({ children, className = "" }: { children: ReactNode; className?: string }) {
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
      className={`vx-tilt ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 980 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <span className="vx-tilt-sheen" aria-hidden="true" />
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
  type = "button",
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  pressed?: boolean;
  label?: string;
  type?: "button" | "submit";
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
      type={type}
      className={className}
      aria-pressed={pressed}
      aria-label={label}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

export function MagneticLink({
  children,
  className = "",
  href,
  external = false,
  strength = 0.22,
  maxTravel,
}: {
  children: ReactNode;
  className?: string;
  href: string;
  external?: boolean;
  strength?: number;
  maxTravel?: number;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });

  function clamp(value: number) {
    if (maxTravel == null) return value;
    return Math.max(-maxTravel, Math.min(maxTravel, value));
  }

  function onMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(clamp((event.clientX - rect.left - rect.width / 2) * strength));
    y.set(clamp((event.clientY - rect.top - rect.height / 2) * strength));
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      className={className}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}

export function ClickSparks({ enabled }: { enabled: boolean }) {
  const reduce = useReducedMotion();
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; dx: number; dy: number; gold: boolean }[]>([]);

  useEffect(() => {
    if (reduce || !enabled) return;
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
  }, [enabled, reduce]);

  return (
    <div className="vx-sparks" aria-hidden="true">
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

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  layoutId,
  labelFor,
  label,
}: {
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
  layoutId: string;
  labelFor: (value: T) => string;
  label: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="vx-seg" role="group" aria-label={label}>
      {options.map((option) => (
        <motion.button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          whileTap={reduce ? undefined : { scale: 0.97 }}
        >
          {value === option ? (
            <motion.span className="vx-seg-pill" layoutId={layoutId} transition={reduce ? { duration: 0 } : SPRING} />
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
  label,
}: {
  items: { id: string; label: string; href: string }[];
  active: string;
  label: string;
}) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(9999);

  return (
    <div className="vx-dock-wrap">
      <nav
        className="vx-dock"
        aria-label={label}
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(9999)}
      >
        {items.map((item) => (
          <DockLink key={item.id} item={item} active={active === item.id} mouseX={mouseX} reduce={Boolean(reduce)} />
        ))}
      </nav>
    </div>
  );
}

function DockLink({
  item,
  active,
  mouseX,
  reduce,
}: {
  item: { id: string; label: string; href: string };
  active: boolean;
  mouseX: ReturnType<typeof useMotionValue<number>>;
  reduce: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const scale = useSpring(1, { stiffness: 320, damping: 22 });

  useEffect(() => {
    if (reduce) return;
    return mouseX.on("change", (value) => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const dist = Math.abs(value - (rect.left + rect.width / 2));
      scale.set(dist > 120 ? 1 : 1 + (1 - dist / 120) * 0.12);
    });
  }, [mouseX, reduce, scale]);

  return (
    <Tooltip label={item.label}>
      <motion.a
        ref={ref}
        className="vx-dock-link"
        href={item.href}
        aria-current={active ? "location" : undefined}
        style={{ scale }}
      >
        {item.label}
      </motion.a>
    </Tooltip>
  );
}

export function EmberField({ enabled }: { enabled: boolean }) {
  return (
    <div className={`vx-embers${enabled ? "" : " is-paused"}`} aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <i key={index} style={{ left: `${6 + index * 6.4}%`, animationDelay: `${index * 0.45}s` }} />
      ))}
    </div>
  );
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`vx-reveal ${className}`}>{children}</div>;
}
