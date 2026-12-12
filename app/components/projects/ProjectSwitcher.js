"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const OPTIONS = [
  { key: null, label: "Current" },
  { key: "a", label: "A · Editorial" },
  { key: "b", label: "B · Dossier" },
  { key: "c", label: "C · Visual" },
];

// Temporary: a small fixed switch so the three directions can be compared side
// by side on one build. Removed once he picks one.
export default function ProjectSwitcher({ current }) {
  const pathname = usePathname();

  return (
    <div className="pv-switch" role="group" aria-label="Project page direction">
      {OPTIONS.map((option) => {
        const active = (current || null) === option.key;
        return (
          <Link
            key={option.label}
            href={option.key ? `${pathname}?v=${option.key}` : pathname}
            className={active ? "is-on" : undefined}
            aria-current={active ? "true" : undefined}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}
