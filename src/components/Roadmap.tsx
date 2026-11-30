import { STATUS_LABEL, roadmap } from "../data/project";
import StatusIcon from "./StatusIcon";

export default function Roadmap() {
  return (
    <section className="panel" aria-labelledby="roadmap-title">
      <div className="panel__head">
        <h2 id="roadmap-title" className="label">Roadmap</h2>
        <span className="panel__hint">No dates promised</span>
      </div>
      <ol className="roadmap">
        {roadmap.map((phase, i) => (
          <li key={phase.title}>
            <details className="phase">
              <summary className="phase__summary">
                <span className="phase__index">{i + 1}</span>
                <span className="phase__title">{phase.title}</span>
                <span className={`status status--${phase.status}`}>
                  <StatusIcon status={phase.status} />
                  {STATUS_LABEL[phase.status]}
                </span>
                <svg className="phase__chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="phase__body">
                {phase.note && <p className="phase__note">{phase.note}</p>}
                <ul className="phase__items">
                  {phase.items.map((item) => (
                    <li key={item.title} className={`phase__item status--${item.status}`}>
                      <StatusIcon status={item.status} />
                      <span>
                        {item.title}
                        <span className="sr-only"> ({STATUS_LABEL[item.status]})</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
