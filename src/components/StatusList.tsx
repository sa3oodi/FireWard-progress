import { STATUS_LABEL, statusList } from "../data/project";
import StatusIcon from "./StatusIcon";

export default function StatusList() {
  return (
    <section className="panel" aria-labelledby="status-title">
      <h2 id="status-title" className="label">Development Status</h2>
      <dl className="status-list">
        {statusList.map((item) => (
          <div className="status-row" key={item.area}>
            <dt className="status-row__area">
              {item.area}
              {item.summary && <span className="status-row__summary">{item.summary}</span>}
            </dt>
            <dd className={`status status--${item.status}`}>
              <StatusIcon status={item.status} />
              {item.label ?? STATUS_LABEL[item.status]}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
