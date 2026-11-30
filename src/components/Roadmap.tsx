import { roadmap, type RoadmapPhase, type Status } from "../data/project";
import Section from "./Section";
import StatusBadge from "./StatusBadge";

/** A phase is complete only when every item is; otherwise it shows the most active state it contains. */
function phaseStatus(p: RoadmapPhase): Status {
  const s = p.items.map((i) => i.status);
  if (s.every((x) => x === "completed")) return "completed";
  if (s.some((x) => x === "in-progress" || x === "completed")) return "in-progress";
  if (s.some((x) => x === "research")) return "research";
  return "planned";
}

export default function Roadmap() {
  return (
    <Section
      id="roadmap"
      index="03"
      eyebrow="Public Roadmap"
      title="The road ahead"
      lede="The broad shape of development, grouped by area. There are no dates here on purpose: items move forward when they are ready."
    >
      <ol className="roadmap">
        {roadmap.map((phase, i) => {
          const st = phaseStatus(phase);
          return (
            <li key={phase.id} className={`phase phase--${st}`} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="phase__marker" aria-hidden="true">
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="phase__body">
                <div className="phase__head">
                  <h3>{phase.title}</h3>
                  <StatusBadge status={st} />
                </div>
                <p className="phase__intro">{phase.intro}</p>
                <ul className="phase__items">
                  {phase.items.map((it) => (
                    <li key={it.title} className={`phase-item phase-item--${it.status}`}>
                      <div className="phase-item__head">
                        <span className="phase-item__title">{it.title}</span>
                        <StatusBadge status={it.status} />
                      </div>
                      <p>{it.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
