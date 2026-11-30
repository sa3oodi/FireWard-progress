import { LAST_UPDATED, project } from "../data/project";
import { formatDate } from "../lib/format";
import Emblem from "./Emblem";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
        <Emblem size={560} className="hero__watermark" />
      </div>
      <div className="container hero__inner">
        <p className="hero__status" data-reveal>
          <span className="pulse" aria-hidden="true" />
          <span className="nowrap">In active development</span>
          <span className="hero__status-sep" aria-hidden="true">/</span>
          <span className="nowrap">Updated {formatDate(LAST_UPDATED)}</span>
        </p>
        <h1 id="hero-title" className="hero__title" data-reveal>
          {project.name.toUpperCase()}
        </h1>
        <p className="hero__tagline" data-reveal>{project.tagline}</p>
        <p className="hero__desc" data-reveal>{project.description}</p>
        <div className="hero__actions" data-reveal>
          <a className="btn btn--primary" href="#progress">
            Explore Development Progress
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn--ghost" href="#roadmap">View Roadmap</a>
        </div>
        <dl className="facts" data-reveal>
          {project.facts.map((f) => (
            <div className="facts__item" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
