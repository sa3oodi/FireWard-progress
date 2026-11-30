import { STATUS_HINT, STATUS_LABEL, type Status } from "../data/project";

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`badge badge--${status}`} title={STATUS_HINT[status]}>
      <span className="badge__dot" aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}
