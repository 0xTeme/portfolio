'use client';

import { useEffect, useRef } from 'react';

interface NodeGraphProps {
  theme: string;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function NodeGraph({ theme }: NodeGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999, active: false };
    let nodes: Node[] = [];

    const readGraphRgb = () => {
      const val = getComputedStyle(document.documentElement)
        .getPropertyValue('--graph-rgb')
        .trim();
      return val || '167, 192, 128';
    };

    let baseRgb = readGraphRgb();

    const setup = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseRgb = readGraphRgb();

      const targetCount = Math.min(28, Math.max(14, Math.floor((width * height) / 14500)));
      if (nodes.length !== targetCount) {
        nodes = Array.from({ length: targetCount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
        }));
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = theme.endsWith('-light');

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * (isLight ? 0.18 : 0.2);
            ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pDist < 140) {
            const alpha = (1 - pDist / 140) * (isLight ? 0.36 : 0.44);
            ctx.strokeStyle = `rgba(${baseRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${baseRgb}, ${isLight ? 0.36 : 0.42})`;
        ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    // Wait one microtask so data-theme attribute has updated before reading computed CSS vars
    const timer = window.setTimeout(() => {
      setup();
      draw();
    }, 0);

    const ro = new ResizeObserver(() => {
      setup();
      if (reducedMotion) draw();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseout', onLeave);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
