"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// The real emblem, revealed once. A module-level flag means a client-side trip
// away from the home page and back does not replay the reveal.
let revealedThisLoad = false;

export default function HeroLogoMark() {
  const [play] = useState(() => !revealedThisLoad);

  useEffect(() => {
    revealedThisLoad = true;
  }, []);

  return (
    <span className={`s-hero__emblem${play ? " is-intro" : ""}`}>
      <span className="s-hero__emblem-bloom" aria-hidden="true" />
      <span className="s-hero__emblem-ring" aria-hidden="true" />
      <Image
        className="s-hero__emblem-img"
        src="/logo-emblem.webp"
        alt="Gamal Ahmed"
        width={384}
        height={368}
        priority
        sizes="(max-width: 720px) 44px, 56px"
      />
      <span className="s-hero__emblem-sweep" aria-hidden="true" />
    </span>
  );
}
