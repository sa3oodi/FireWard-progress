import { STATUS_LABEL, progress, statusList, type Status } from "../data/project";

const isDone = (status: Status) => status === "complete" || status === "prototype-complete";

function ProgressBar() {
  const done = statusList.filter((item) => isDone(item.status)).length;
  const total = statusList.length;
  const calculated = progress.percent === null;
  const raw = calculated ? (total ? (done / total) * 100 : 0) : (progress.percent as number);
  const percent = Math.round(Math.min(100, Math.max(0, raw)));

  return (
    <div className="progress">
      <div className="progress__head">
        <span id="progress-label" className="progress__label">{progress.label}</span>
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
      {calculated && (
        <p className="progress__caption">
          {done} of {total} areas complete
        </p>
      )}
    </div>
  );
}

/** Small glyph: filled check = complete, half-filled = in progress, empty ring = planned. */
function StatusIcon({ status }: { status: Status }) {
  const done = isDone(status);
  return (
    <svg className="status__icon" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      {done ? (
        <>
          <circle cx="7" cy="7" r="7" fill="currentColor" />
          <path d="M4 7.2 6.1 9.2 10 5" fill="none" stroke="var(--bg)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : status === "in-progress" ? (
        <>
          <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 3.2a3.8 3.8 0 0 1 0 7.6Z" fill="currentColor" />
        </>
      ) : (
        <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      )}
    </svg>
  );
}

export default function StatusList() {
  return (
    <section className="panel" aria-labelledby="status-title">
      <h2 id="status-title" className="label">Development Status</h2>
      <ProgressBar />
      <dl className="status-list">
        {statusList.map((item) => (
          <div className="status-row" key={item.area}>
            <dt className="status-row__area">{item.area}</dt>
            <dd className={`status status--${item.status}`}>
              <StatusIcon status={item.status} />
              {STATUS_LABEL[item.status]}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
