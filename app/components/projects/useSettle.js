"use client";

import { useEffect } from "react";

// Anything marked data-settle settles in as it enters the viewport.
// IntersectionObserver only, so it never touches lenis.
export function useSettle(deps = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-settle]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function splitTitle(title = "") {
  const name = title.split(" – ")[0].trim();
  const words = name.split(" ");
  if (words.length < 2) return [name, ""];
  const last = words.pop();
  return [words.join(" "), last];
}

export function subtitleOf(title = "") {
  const parts = title.split(" – ");
  return parts.length > 1 ? parts.slice(1).join(" – ") : "";
}
