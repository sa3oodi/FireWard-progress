import type { Status } from "../data/project";

/** Small glyph: filled check = completed, half-filled = in progress, empty ring = planned. */
export default function StatusIcon({ status }: { status: Status }) {
  return (
    <svg className="status__icon" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      {status === "completed" ? (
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
