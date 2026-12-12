"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Lenis from "lenis";

// AOS hides every [data-aos] element with its own CSS until it decides to
// reveal it, so the page must never depend on the library having run. The
// hiding is gated behind html.aos-ready (globals.css): the class goes on only
// when AOS is about to initialise, and comes straight back off if it did not,
// which leaves every reveal element visible rather than invisible.
const READY = "aos-ready";
const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useAOS(deps = []) {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = prefersReduced();

    // One lenis for the page, created here beside the reveals so there is a
    // single scroll loop. AOS listens to window scroll, which lenis drives,
    // so the two never argue over the scroll position.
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

    // Under reduced motion the reveals are not animated at all: AOS is left
    // inert and the gate stays shut, so the content is simply there.
    if (!reduce) {
      root.classList.add(READY);

      let started = false;
      try {
        AOS.init({
          duration: 1000,
          easing: "ease-out-quart",
          once: false,
          mirror: false,
          offset: 60,
          anchorPlacement: "top-bottom",
          // AOS's own switch, re-read on every refresh rather than captured
          // once at mount, so a changed system setting is honoured.
          disable: prefersReduced,
        });
        const reveals = document.querySelectorAll("[data-aos]");
        started =
          reveals.length === 0 ||
          document.querySelectorAll("[data-aos].aos-init").length > 0;
      } catch (err) {
        started = false;
      }

      // Fail open: no AOS, no hidden content.
      if (!started) root.classList.remove(READY);
    }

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
