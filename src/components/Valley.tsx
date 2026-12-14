"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { duskView, evening } from "./evening";
import styles from "./valley.module.css";

const turn = Math.PI * 2;

type Scene = "day" | "dusk";

function leaves(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const phone = width <= 660;
  // Backlit grass seeds lift off the ridge in the prevailing breeze.
  for (let i = 1; i <= 34; i++) {
    const elapsed = (i * 0.618 + time / (5.5 + (i % 6))) % 1;
    const wave = time * 1.7 + i * 11;
    const x = width * (1.03 - elapsed * (phone ? 0.85 : 0.42) - (i % 5) * 0.052) + 6 * Math.cos(wave);
    const y = height * (1 - (i % 8) * 0.034 - elapsed * 0.13) + 11 * Math.sin(wave);
    const r = 0.65 + (i % 5) * 0.42;
    ctx.globalAlpha = Math.sin(Math.PI * elapsed) * 0.88;
    ctx.fillStyle = i % 3 ? "#fffce1" : "#ffe588";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.7, r * 0.64, -wave * 0.6, 0, turn);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function animateValley(canvas: HTMLCanvasElement, scene: Scene, elapsedTime: { current: number }) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  let dusk: ReturnType<typeof duskView> | undefined;
  let width = 0,
    height = 0,
    frame = 0,
    previous = 0,
    time = elapsedTime.current,
    visible = false;
  // With reduced motion the canvas is display:none, so its measured size is zero.
  const resize = new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const dpi = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(width * dpi);
    canvas.height = Math.round(height * dpi);
    ctx.setTransform(dpi, 0, 0, dpi, 0, 0);
    if (scene === "dusk" && canvas.parentElement && width && height)
      dusk = duskView(canvas.parentElement, width, height);
    sync();
  });
  resize.observe(canvas);
  function render(now: number) {
    frame = requestAnimationFrame(render);
    if (now - previous < 1000 / 32) return;
    if (previous) time += Math.min(now - previous, 70) / 1000;
    previous = now;
    ctx.clearRect(0, 0, width, height);
    if (dusk) evening(ctx, dusk, time);
    else leaves(ctx, width, height, time);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    const running = visible && width > 0 && height > 0 && !document.hidden;
    canvas.toggleAttribute("data-running", running);
    if (running) frame = requestAnimationFrame(render);
  }
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  view.observe(canvas.parentElement ?? canvas);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    canvas.removeAttribute("data-running");
    elapsedTime.current = time;
    view.disconnect();
    resize.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}

export function Valley({ scene = "day" }: { scene?: Scene }) {
  const label = scene === "day" ? "landscape" : "evening";
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsedTime = useRef(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!paused && ref.current) return animateValley(ref.current, scene, elapsedTime);
  }, [paused, scene]);
  return (
    <>
      <canvas data-scene={scene} className={styles.breeze} ref={ref} aria-hidden="true" />
      <button
        className={styles.control}
        aria-label={(paused ? "Play " : "Pause ") + label + " animation"}
        type="button"
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
      </button>
    </>
  );
}
