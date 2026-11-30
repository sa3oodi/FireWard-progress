import { useMemo, useState } from "react";
import { milestones, STATUS_HINT, STATUS_LABEL, type Status } from "../data/project";
import Section from "./Section";
import StatusBadge from "./StatusBadge";

const ORDER: Status[] = ["completed", "in-progress", "planned", "research"];
type Filter = "all" | Status;

export default function Progress() {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = useMemo(() => {
    const c: Record<Status, number> = { completed: 0, "in-progress": 0, planned: 0, research: 0 };
    milestones.forEach((m) => (c[m.status] += 1));
    return c;
  }, []);
  const shown = filter === "all" ? milestones : milestones.filter((m) => m.status === filter);

  return (
    <Section
      id="progress"
      index="02"
      eyebrow="Development Progress"
      title="Where FireWard stands today"
      lede="Every area of the game, with its honest current status. Completed foundations are prototype-level: they work and have been tested, but they are not final, production-ready quality."
      className="section--progress"
    >
      <div className="status-summary" data-reveal>
        {ORDER.map((s) => (
          <div className={`status-summary__item status-summary__item--${s}`} key={s}>
            <span className="status-summary__count">{counts[s]}</span>
            <span className="status-summary__label">{STATUS_LABEL[s]}</span>
            <span className="status-summary__hint">{STATUS_HINT[s]}</span>
          </div>
        ))}
      </div>

      <div className="filters" role="group" aria-label="Filter development areas by status" data-reveal>
        {(["all", ...ORDER] as Filter[]).map((f) => {
          const n = f === "all" ? milestones.length : counts[f];
          if (f !== "all" && n === 0) return null;
          return (
            <button
              key={f}
              type="button"
              className={`filter${filter === f ? " is-active" : ""}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === "all" ? "All areas" : STATUS_LABEL[f]}
              <span className="filter__n">{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="cards" aria-live="polite">
        {shown.map((m) => (
          <li key={m.id} className={`card card--${m.status}`}>
            <div className="card__top">
              <span className="card__category">{m.category}</span>
              <StatusBadge status={m.status} />
            </div>
            <h3 className="card__title">{m.title}</h3>
            <p className="card__text">{m.summary}</p>
            {m.stage && <span className="card__stage">{m.stage}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
