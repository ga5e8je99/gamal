"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { LOGO_PATH, LOGO_VIEWBOX } from "./logoPath";
import { logoIntroWillPlay, markLogoIntroPlayed } from "./logoIntroState";

// The header mark draws itself on the first paint, then lands in the header
// where it lives. The markup is server rendered so the draw starts with the
// page instead of waiting for hydration; the only script here measures the
// header mark so the plate can land on it. If that measurement arrives too
// late to be seen, the plate fades out in place instead of jumping.
export default function LogoIntro() {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (!logoIntroWillPlay()) {
      document.querySelectorAll(".s-logo-veil, .s-logo-stage").forEach((n) => n.remove());
      return;
    }
    const mark = document.querySelector(".site-nav__mark");
    const late = () => {
      if (getComputedStyle(stage).visibility !== "hidden") stage.classList.add("is-late");
    };
    if (!mark || performance.now() > 1500) return late();
    const s = stage.getBoundingClientRect();
    const m = mark.getBoundingClientRect();
    if (!s.width || !m.width) return late();
    const dx = m.left + m.width / 2 - (s.left + s.width / 2);
    const dy = m.top + m.height / 2 - (s.top + s.height / 2);
    const scale = m.width / s.width;
    // Measured in script rather than in CSS so the plate lands on the exact
    // header position instead of a value resolved before hydration.
    stage.animate(
      [
        { transform: "translate(-50%, -50%) scale(1)" },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${scale.toFixed(4)})` },
      ],
      {
        duration: 340,
        delay: Math.max(0, 1660 - performance.now()),
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      }
    );
  }, []);

  useEffect(() => {
    markLogoIntroPlayed();
  }, []);

  return (
    <>
      <span className="s-logo-veil" aria-hidden="true" />
      <span className="s-logo-stage" ref={stageRef} aria-hidden="true">
        <svg className="s-logo-stage__svg" viewBox={LOGO_VIEWBOX} role="presentation">
        <defs>
          <clipPath id="s-logo-clip">
            <path d={LOGO_PATH} />
          </clipPath>
        </defs>
        <g clipPath="url(#s-logo-clip)">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <image className="s-logo-stage__art" href="/logo-emblem.webp" x="0" y="0" width="699" height="670" />
        </g>
        <path className="s-logo-stage__line" d={LOGO_PATH} pathLength="1" fill="none" />
        </svg>
      </span>
    </>
  );
}
