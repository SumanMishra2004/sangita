"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  r: number;
  community: 0 | 1 | 2;
  influential?: boolean;
  vx: number;
  vy: number;
}

interface Edge {
  a: number;
  b: number;
}

const NODE_COLORS = ["#244a67", "#60798b", "#a77b43"];
const NODES_DATA: Omit<Node, "vx" | "vy">[] = [
  // Community 0 (navy)
  { x: 0.18, y: 0.28, r: 7, community: 0, influential: true },
  { x: 0.11, y: 0.42, r: 4, community: 0 },
  { x: 0.26, y: 0.18, r: 4, community: 0 },
  { x: 0.08, y: 0.22, r: 3.5, community: 0 },
  { x: 0.22, y: 0.44, r: 3.5, community: 0 },
  // Community 1 (steel)
  { x: 0.52, y: 0.32, r: 6, community: 1, influential: true },
  { x: 0.46, y: 0.46, r: 4, community: 1 },
  { x: 0.60, y: 0.44, r: 4, community: 1 },
  { x: 0.56, y: 0.20, r: 3.5, community: 1 },
  { x: 0.42, y: 0.22, r: 3.5, community: 1 },
  // Community 2 (bronze)
  { x: 0.80, y: 0.38, r: 5.5, community: 2, influential: true },
  { x: 0.74, y: 0.52, r: 4, community: 2 },
  { x: 0.86, y: 0.52, r: 3.5, community: 2 },
  { x: 0.74, y: 0.24, r: 3.5, community: 2 },
  { x: 0.88, y: 0.26, r: 3, community: 2 },
];

const EDGES_DATA: Edge[] = [
  { a: 0, b: 1 }, { a: 0, b: 2 }, { a: 0, b: 3 }, { a: 0, b: 4 },
  { a: 1, b: 3 }, { a: 2, b: 4 },
  { a: 5, b: 6 }, { a: 5, b: 7 }, { a: 5, b: 8 }, { a: 5, b: 9 },
  { a: 6, b: 7 }, { a: 8, b: 9 },
  { a: 10, b: 11 }, { a: 10, b: 12 }, { a: 10, b: 13 }, { a: 10, b: 14 },
  { a: 11, b: 12 }, { a: 13, b: 14 },
  // Inter-community
  { a: 0, b: 5 }, { a: 5, b: 10 }, { a: 2, b: 9 }, { a: 7, b: 13 },
];

export function NetworkGraph({
  className = "",
  animated = true,
  opacity = 0.28,
}: {
  className?: string;
  animated?: boolean;
  opacity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>(
    NODES_DATA.map((n) => ({
      ...n,
      vx: (Math.random() - 0.5) * 0.0004,
      vy: (Math.random() - 0.5) * 0.0004,
    })),
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const nodes = nodesRef.current;

      // Update positions (gentle drift)
      if (animated && !prefersReduced) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0.05 || n.x > 0.95) n.vx *= -1;
          if (n.y < 0.05 || n.y > 0.95) n.vy *= -1;
        });
      }

      // Edges
      ctx.globalAlpha = opacity * 0.65;
      EDGES_DATA.forEach(({ a, b }) => {
        const na = nodes[a], nb = nodes[b];
        const isCross = na.community !== nb.community;
        ctx.beginPath();
        ctx.moveTo(na.x * W, na.y * H);
        ctx.lineTo(nb.x * W, nb.y * H);
        ctx.strokeStyle = isCross ? "#a77b43" : NODE_COLORS[na.community];
        ctx.lineWidth = isCross ? 0.8 : 1.1;
        ctx.stroke();
      });

      // Nodes
      nodes.forEach((n) => {
        ctx.globalAlpha = opacity;
        ctx.beginPath();
        ctx.arc(n.x * W, n.y * H, n.r * (W / 500), 0, Math.PI * 2);
        ctx.fillStyle = NODE_COLORS[n.community];
        ctx.fill();
        if (n.influential) {
          ctx.globalAlpha = opacity * 0.35;
          ctx.beginPath();
          ctx.arc(n.x * W, n.y * H, (n.r + 5) * (W / 500), 0, Math.PI * 2);
          ctx.strokeStyle = NODE_COLORS[n.community];
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      (canvas as HTMLCanvasElement & { _w: number; _h: number })._w = rect.width;
      (canvas as HTMLCanvasElement & { _w: number; _h: number })._h = rect.height;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const loop = () => {
      draw();
      if (animated && !prefersReduced) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };
    loop();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, [animated, opacity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
      style={{ display: "block" }}
    />
  );
}
