import { TECH } from "./content";

function Copy({ duplicate }) {
  return (
    <ul className="s-tech__copy" aria-hidden={duplicate ? "true" : undefined}>
      {TECH.map((name) => (
        <li className="s-tech__item" key={name}>
          <span className="s-tech__name">{name}</span>
          <span className="s-tech__dot" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

// A quiet band of the stack, drawn from the case studies and the CV. Two
// identical copies sit side by side and the rail travels exactly one copy
// width, so the loop has no seam; in RTL the travel reverses.
export default function TechMarquee() {
  return (
    <div className="s-tech">
      <div className="s-tech__viewport">
        <div className="s-tech__rail">
          <Copy />
          <Copy duplicate />
        </div>
      </div>
    </div>
  );
}
