"use client";

import { useCallback, useEffect, useRef } from "react";

export default function Tilt3D({
  children,
  className = "",
  maxTilt = 8,
  scale = 1.018,
  glare = true,
  as: Component = "div",
  ...rest
}) {
  const elRef = useRef(null);
  const rafRef = useRef(0);
  const enabledRef = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    enabledRef.current = !reduce && !coarse;
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback(
    (e) => {
      if (!enabledRef.current || !elRef.current) return;
      const el = elRef.current;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * (maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        el.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
        el.style.setProperty("--tilt-x", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--tilt-y", `${(py * 100).toFixed(1)}%`);
        el.style.setProperty("--tilt-glare", "1");
      });
    },
    [maxTilt, scale]
  );

  const handlePointerLeave = useCallback(() => {
    if (!elRef.current) return;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    const el = elRef.current;
    el.style.transform = "perspective(1050px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    el.style.setProperty("--tilt-glare", "0");
  }, []);

  return (
    <Component
      ref={elRef}
      className={`s-tilt3d ${glare ? "s-tilt3d--glare" : ""} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
      {glare ? <span className="s-tilt3d__shine" aria-hidden="true" /> : null}
    </Component>
  );
}
