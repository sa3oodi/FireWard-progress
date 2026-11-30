import { LAST_UPDATED, project } from "../data/project";
import { formatDate } from "../lib/format";
import Emblem from "./Emblem";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Emblem size={36} />
          <div>
            <p className="site-footer__name">FIREWARD</p>
            <p className="site-footer__sub">{project.tagline}</p>
          </div>
        </div>
        <div className="site-footer__meta">
          <p>
            Progress last updated <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
          </p>
          <p>
            <a href={project.progressRepoUrl} rel="noopener">This site on GitHub</a>
            <span aria-hidden="true"> · </span>
            <a href="#top">Back to top</a>
          </p>
        </div>
      </div>
      <div className="container site-footer__legal">
        <p>FireWard is an independent game in development. All information on this page is subject to change.</p>
      </div>
    </footer>
  );
}
