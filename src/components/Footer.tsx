import { LAST_UPDATED } from "../data/project";
import { formatDate } from "../lib/format";

export default function Footer() {
  return (
    <footer className="footer">
      Last updated: <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
    </footer>
  );
}
