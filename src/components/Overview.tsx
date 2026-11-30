import { project } from "../data/project";
import Section from "./Section";

const ICONS = [
  // reticle
  <svg key="a" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" /><path d="M12 2v5M12 17v5M2 12h5M17 12h5" /></svg>,
  // movement chevrons
  <svg key="b" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17l7-7 7 7M5 11l7-7 7 7" /></svg>,
  // squad
  <svg key="c" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2.5 20c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5M10.5 20c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5" /></svg>,
];

export default function Overview() {
  return (
    <Section id="overview" index="01" eyebrow="The Project" title="Grounded combat. Every fight earned.">
      <div className="overview">
        <div className="overview__text" data-reveal>
          {project.overview.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <ul className="pillars">
          {project.pillars.map((p, i) => (
            <li className="pillar" key={p.title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="pillar__icon">{ICONS[i % ICONS.length]}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
