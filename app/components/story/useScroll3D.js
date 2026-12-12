"use client";

import { useEffect } from "react";

export function useScroll3D(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-scroll-3d]"));
    const expSlots = Array.from(document.querySelectorAll(".s-exp__slot"));
    if (!nodes.length && !expSlots.length) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => {
        node.style.setProperty("--s3d", "0");
        node.style.setProperty("--s3d-abs", "0");
        node.style.setProperty("--s3d-enter", "1");
        node.style.setProperty("--hero-exit", "0");
      });
      return undefined;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const vh = Math.max(window.innerHeight, 1);
      const y = window.scrollY;
      const heroExit = Math.min(1, Math.max(0, y / (vh * 0.85)));

      // Batch reads first to avoid forced reflows
      const measurements = nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const progress = Math.max(-1.2, Math.min(1.2, (vh * 0.55 - center) / (vh * 0.72)));
        const enter = Math.max(0, Math.min(1, (vh * 1.02 - rect.top) / (vh * 0.56)));
        return { node, progress, enter };
      });

      let bestExp = -1;
      let bestExpDist = Infinity;
      const targetCenter = vh * 0.52;
      expSlots.forEach((slot, idx) => {
        const rect = slot.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const dist = Math.abs(rect.top + rect.height * 0.5 - targetCenter);
          if (dist < bestExpDist) {
            bestExpDist = dist;
            bestExp = idx;
          }
        }
      });

      // Batch writes
      for (let i = 0; i < measurements.length; i++) {
        const { node, progress, enter } = measurements[i];
        node.style.setProperty("--s3d", progress.toFixed(4));
        node.style.setProperty("--s3d-abs", Math.abs(progress).toFixed(4));
        node.style.setProperty("--s3d-enter", enter.toFixed(4));
        node.style.setProperty("--hero-exit", heroExit.toFixed(4));
      }

      expSlots.forEach((slot, idx) => {
        slot.dataset.active = idx === bestExp ? "true" : "false";
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
