import { overallProgress } from "../data/project";

export default function OverallProgress() {
  const percent = Math.round(Math.min(100, Math.max(0, overallProgress.percent)));
  return (
    <section className="panel progress" aria-labelledby="progress-label">
      <div className="progress__head">
        <h2 id="progress-label" className="label">{overallProgress.label}</h2>
        <span className="progress__value">{percent}%</span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-labelledby="progress-label"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress__note">{overallProgress.note}</p>
    </section>
  );
}
