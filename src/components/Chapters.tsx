"use client";

import { useEffect } from "react";

// A trackpad can send hundreds of events for one flick. Momentum can pause
// briefly, speed up or plateau, so don't re-arm on changes in delta size.
function wheelGesture() {
  let last = -Infinity;
  let travel = 0;
  let direction = 0;
  return (dy: number, time: number) => {
    if (time - last > 190) direction = travel = 0;
    last = time;
    if (Math.sign(dy) === direction) {
      travel = 0;
      return 0;
    }

    travel += dy;
    // Ignore a slight rebound at the end of a flick, allow a real reversal.
    if (Math.abs(travel) < (direction ? 32 : 18)) return 0;
    direction = Math.sign(travel);
    travel = 0;
    return direction;
  };
}

// Work out stops from the actual layout on each new gesture. A tall chapter
// needs several evenly spaced views, never a tiny hop for leftover padding.
function readingStops(header: HTMLElement, sections: NodeListOf<HTMLElement>) {
  const limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const height = innerHeight - header.offsetHeight;
  const offset = (element: Element) =>
    Math.round(element.getBoundingClientRect().top + scrollY - header.offsetHeight);
  const stops = [0];
  if (height <= 0) return stops;
  let start = 0;
  for (let i = 0; i < sections.length && start < limit; i++) {
    const next = sections[i + 1];
    const edge = next ? offset(next) : limit;
    // A wrapped footer can extend just past the last viewport. Distribute
    // that extra height across the final steps instead of a separate nudge.
    const threshold = next?.matches("footer") ? height * 0.3 : 32;
    const end = edge >= limit - threshold ? limit : edge;
    const distance = end - start;
    if (distance <= 0) continue;

    // A little bottom padding can sit below the fold. On stacked layouts
    // align the second view with the demo or list when both halves fit.
    const count = Math.ceil((distance - Math.min(40, height * 0.06)) / height);
    const marker = count === 2 && sections[i].querySelector("[data-reading-break]");
    const split = marker ? offset(marker) - 24 : 0;
    for (let step = 1; step < count; step++) {
      const mid = start + Math.round((distance * step) / count);
      stops.push(
        marker &&
          Math.abs(split - mid) < height * 0.18 &&
          split - start <= height &&
          end - split <= height
          ? split
          : mid,
      );
    }
    stops.push(end);
    start = end;
  }
  return stops;
}

export function Chapters() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-nav")!;
    const sections = document.querySelectorAll<HTMLElement>("main > [data-chapter], footer.bottom");
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const wheelStep = wheelGesture();
    const skip = (event: Event) =>
      !motion.matches ||
      event.defaultPrevented ||
      innerHeight <= header.offsetHeight + 100 ||
      (window.visualViewport?.scale ?? 1) > 1.01 ||
      header.querySelector('[aria-expanded="true"]') ||
      document.activeElement?.matches(
        'input:not([type="range"]), textarea, select, [contenteditable]',
      ) ||
      (event.target instanceof Element &&
        event.target.closest("textarea, select, [contenteditable]"));

    function adjacent() {
      const stops = readingStops(header, sections);
      return {
        up: stops.findLast((y) => y < scrollY - 2) ?? 0,
        down: stops.find((y) => y > scrollY + 2) ?? stops[stops.length - 1],
      };
    }

    // Never queue steps relative to a destination the reader hasn't seen.
    let frame = 0;
    let moving = 0;
    function cancel() {
      cancelAnimationFrame(frame);
      moving = 0;
    }
    function go(top: number) {
      cancel();
      const from = scrollY;
      if (Math.abs(top - from) < 1) return;
      moving = Math.sign(top - from);
      const duration = Math.min(460, 180 + Math.abs(top - from) * 0.29);
      const start = performance.now();
      function tick(now: number) {
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        const progress = t * t * (3 - 2 * t);
        window.scrollTo({ top: from + (top - from) * progress, behavior: "instant" });
        if (t < 1) frame = requestAnimationFrame(tick);
        else moving = 0;
      }
      frame = requestAnimationFrame(tick);
    }

    function wheel(event: WheelEvent) {
      if (
        !event.cancelable ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        skip(event)
      )
        return;
      event.preventDefault();
      const direction = wheelStep(event.deltaY * (event.deltaMode ? 18 : 1), event.timeStamp);
      if (!direction || direction === moving) return;
      const { up, down } = adjacent();
      go(direction > 0 ? down : up);
    }

    type Swipe = ReturnType<typeof adjacent> & { x: number; y: number; origin: number; dy: number };
    let swipe: Swipe | undefined;
    function start(event: TouchEvent) {
      swipe = undefined;
      cancel();
      if (
        event.touches.length !== 1 ||
        skip(event) ||
        (event.target instanceof Element && event.target.closest("input"))
      )
        return;
      const { clientX: x, clientY: y } = event.touches[0];
      swipe = { x, y, dy: 0, origin: scrollY, ...adjacent() };
    }
    function move(event: TouchEvent) {
      if (!swipe) return;
      const { clientX, clientY } = event.touches[0];
      const dy = swipe.y - clientY;
      if (
        !event.cancelable ||
        event.touches.length !== 1 ||
        (!swipe.dy && Math.abs(dy) < Math.abs(swipe.x - clientX))
      ) {
        swipe = undefined;
        return;
      }
      event.preventDefault();
      swipe.dy = dy;
      const top = Math.min(swipe.down, Math.max(swipe.up, swipe.origin + dy));
      window.scrollTo({ top, behavior: "instant" });
    }
    function finish() {
      if (swipe?.dy) {
        const { origin, dy, up, down } = swipe;
        const threshold = Math.min(64, innerHeight * 0.075);
        go(Math.abs(dy) < threshold ? origin : dy > 0 ? down : up);
      }
      swipe = undefined;
    }

    const controller = new AbortController();
    const { signal } = controller;
    window.addEventListener("wheel", wheel, { passive: false, signal });
    window.addEventListener("touchstart", start, { passive: true, signal });
    window.addEventListener("touchmove", move, { passive: false, signal });
    window.addEventListener("touchend", finish, { signal });
    window.addEventListener(
      "touchcancel",
      () => {
        swipe = undefined;
      },
      { signal },
    );
    for (const type of ["pointerdown", "keydown", "hashchange", "resize"])
      window.addEventListener(type, cancel, { signal });
    motion.addEventListener("change", cancel, { signal });
    return () => {
      controller.abort();
      cancel();
    };
  }, []);
  return null;
}
