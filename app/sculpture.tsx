"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const { sin, cos, PI } = Math;
const tau = 2 * PI;

// Distribuição esférica de Fibonacci. As conexões são calculadas só na montagem.
function network() {
  const count = 480;
  const nodes = Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * i + 1) / count;
    const r = Math.sqrt(1 - y * y);
    const angle = i * PI * (3 - Math.sqrt(5));
    return {
      x: r * cos(angle),
      y,
      z: r * sin(angle),
      u: 0,
      v: 0,
      depth: 0,
      energy: 0,
    };
  });
  const edges = [];
  for (const [i, a] of nodes.entries()) {
    for (let j = i + 1; j < count; j++) {
      const b = nodes[j];
      if (a.x * b.x + a.y * b.y + a.z * b.z > 0.975) edges.push({ a, b });
    }
  }
  return { nodes, edges };
}

function draw(
  ctx: CanvasRenderingContext2D,
  mesh: ReturnType<typeof network>,
  time: number,
  pointer: { x: number; y: number; strength: number },
) {
  const scale = ctx.canvas.width / 640;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, 640, 640);
  ctx.translate(320, 320);
  const yaw = time * 0.16 + pointer.x * pointer.strength * 0.001;
  const tilt = 0.25 * sin(time * 0.45) - pointer.y * pointer.strength * 0.001;
  for (const n of mesh.nodes) {
    const x = n.x * cos(yaw) + n.z * sin(yaw);
    const z = n.z * cos(yaw) - n.x * sin(yaw);
    const y = n.y * cos(tilt) - z * sin(tilt);
    n.depth = (1 + z * cos(tilt) + n.y * sin(tilt)) / 2;
    const wave = sin(4 * n.y + time) * cos(3 * n.x - time * 0.7);
    const r = 244 + 27 * wave + 13 * sin(5 * n.z + time * 0.75);
    const dx = pointer.x - x * r,
      dy = pointer.y - y * r;
    const near = pointer.strength * Math.exp(-(dx * dx + dy * dy) / 14000);
    n.u = x * r + dx * near * 0.34;
    n.v = y * r + dy * near * 0.34;
    n.energy = Math.min(
      1,
      near + Math.pow(0.5 + 0.5 * cos(6 * n.y + 3 * n.x - time * 2), 8),
    );
  }
  // Uma onda de ativação se propaga pela malha, reforçada perto do cursor.
  for (const { a, b } of mesh.edges) {
    const energy = (a.energy + b.energy) / 2;
    ctx.globalAlpha = 0.12 + 0.35 * a.depth + 0.42 * energy;
    ctx.strokeStyle = energy > 0.22 ? "#ff4c0b" : "#39281d";
    ctx.lineWidth = 0.78 + energy * 1.6;
    ctx.beginPath();
    ctx.moveTo(a.u, a.v);
    ctx.lineTo(b.u, b.v);
    ctx.stroke();
  }
  for (const n of mesh.nodes) {
    const radius = 1.3 + 1.7 * n.depth + 2 * n.energy;
    if (n.energy > 0.15) {
      ctx.globalAlpha = 0.17 * n.energy;
      ctx.fillStyle = "#ff501d";
      ctx.beginPath();
      ctx.arc(n.u, n.v, radius * 2.8, 0, tau);
      ctx.fill();
    }
    ctx.globalAlpha = 0.35 + 0.65 * n.depth;
    ctx.fillStyle = n.energy > 0.25 ? "#ff4600" : "#191916";
    ctx.beginPath();
    ctx.arc(n.u, n.v, radius, 0, tau);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export default function Sculpture({ lang }: { lang: "pt" | "en" }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef({ x: 0, y: 0, strength: 0 });
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  const clock = useRef(0);
  const pointer = useRef({ x: 0, y: 0, strength: 0 });
  const mesh = useRef<ReturnType<typeof network> | null>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const graph = (mesh.current ??= network());
    let frame = 0,
      last = 0;
    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock.current += dt;
      const easing = 1 - Math.exp(-6 * dt);
      for (const key of ["x", "y", "strength"] as const) {
        pointer.current[key] +=
          (target.current[key] - pointer.current[key]) * easing;
      }
      draw(ctx, graph, clock.current, pointer.current);
      frame = requestAnimationFrame(animate);
    };
    draw(ctx, graph, clock.current, pointer.current);
    if (paused) return;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(animate);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);
  return (
    <figure>
      <div className="stage">
        <canvas
          ref={canvas}
          width={1200}
          height={1200}
          role="img"
          aria-label={
            lang === "pt"
              ? "Rede neural esférica com pulsos laranja entre os nós"
              : "Spherical neural network with orange pulses between nodes"
          }
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            target.current = {
              x: ((e.clientX - rect.left) * 640) / rect.width - 320,
              y: ((e.clientY - rect.top) * 640) / rect.height - 320,
              strength: 1,
            };
          }}
          onPointerLeave={() => (target.current.strength = 0)}
          onPointerCancel={() => (target.current.strength = 0)}
        />
      </div>
      <figcaption>
        <span>{lang === "pt" ? "Rede neural" : "Neural network"}</span>
        <button
          className="pause"
          aria-label={
            paused
              ? lang === "pt"
                ? "Animar rede neural"
                : "Play neural network"
              : lang === "pt"
                ? "Pausar rede neural"
                : "Pause neural network"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}
