"use client";

import { useEffect, useRef, useState } from "react";

// A headline that types itself out once, then keeps a caret that settles.
// The full line is always in the box as a hidden ghost, so the height is
// reserved and nothing below jumps while the text grows. Reduced motion gets
// the finished line with no caret loop.
export default function TypingLine({ text, speed = 48, startDelay = 420 }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timers = useRef([]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) {
      setReduced(true);
      setCount(text.length);
      setDone(true);
      return undefined;
    }

    let i = 0;
    let cancelled = false;
    const step = () => {
      if (cancelled) return;
      i += 1;
      setCount(i);
      if (i >= text.length) {
        setDone(true);
        return;
      }
      timers.current.push(window.setTimeout(step, speed));
    };
    timers.current.push(window.setTimeout(step, startDelay));

    return () => {
      cancelled = true;
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, [text, speed, startDelay]);

  return (
    <span className="s-type" aria-label={text}>
      <span className="s-type__ghost" aria-hidden="true">
        {text}
      </span>
      <span className="s-type__live" aria-hidden="true">
        {text.slice(0, count)}
        {reduced ? null : <span className={`s-type__caret${done ? " is-done" : ""}`} />}
      </span>
    </span>
  );
}
