"use client";

import { useEffect, useRef } from "react";

export function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame: number;
    const blobs = [
      { x: 0.3, y: 0.4, r: 0.35, hue: 270, speed: 0.0003 },
      { x: 0.7, y: 0.6, r: 0.3, hue: 290, speed: 0.0004 },
      { x: 0.5, y: 0.2, r: 0.25, hue: 45, speed: 0.0002 },
    ];
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      blobs.forEach((b, i) => {
        b.x += Math.sin(t * b.speed * 1000 + i) * 0.0008;
        b.y += Math.cos(t * b.speed * 800 + i * 2) * 0.0006;

        const cx = b.x * canvas.width;
        const cy = b.y * canvas.height;
        const radius = b.r * Math.min(canvas.width, canvas.height);

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `hsla(${b.hue}, 100%, 55%, 0.07)`);
        grad.addColorStop(0.5, `hsla(${b.hue}, 80%, 40%, 0.03)`);
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      frame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div className="live-bg" />
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-80" />
    </>
  );
}
