"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Lenis from "lenis";

export function useAOS(deps = []) {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis = null;
    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        autoRaf: true,
        allowNestedScroll: true,
        anchors: { offset: -86 },
      });
    }

    AOS.init({
      duration: 1000,
      easing: "ease-out-quart",
      once: false,
      mirror: false,
      offset: 60,
      anchorPlacement: "top-bottom",
      disable: reduce,
    });

    const refresh = () => AOS.refresh();
    const refreshHard = () => AOS.refreshHard();

    const rafId = window.requestAnimationFrame(refreshHard);
    const t1 = window.setTimeout(refresh, 380);
    window.addEventListener("load", refresh);
    window.addEventListener("hashchange", refreshHard);

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.removeEventListener("load", refresh);
      window.removeEventListener("hashchange", refreshHard);
      lenis?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
