import { devlog } from "../data/project";
import { assetUrl, formatDate } from "../lib/format";
import Section from "./Section";
import StatusBadge from "./StatusBadge";

export default function Devlog() {
  return (
    <Section
      id="devlog"
      index="04"
      eyebrow="Devlog"
      title="Development updates"
      lede="Notable steps in FireWard's development, newest first."
    >
      <ol className="timeline">
        {devlog.map((e) => (
          <li key={e.id} id={`devlog-${e.id}`} className="entry" data-reveal>
            <div className="entry__rail" aria-hidden="true">
              <span className={`entry__dot entry__dot--${e.status}`} />
            </div>
            <article className="entry__card">
              <header className="entry__meta">
                {e.date ? (
                  <time dateTime={e.date}>{formatDate(e.date)}</time>
                ) : (
                  <span className="entry__undated">Early development</span>
                )}
                <span className="entry__cat">{e.category}</span>
                {e.milestone && <span className="entry__milestone">{e.milestone}</span>}
                <StatusBadge status={e.status} />
              </header>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
              {e.media && (
                <figure className="entry__media">
                  {e.media.type === "image" ? (
                    <img src={assetUrl(e.media.src)} alt={e.media.alt} loading="lazy" decoding="async" />
                  ) : (
                    <video
                      src={assetUrl(e.media.src)}
                      poster={e.media.poster ? assetUrl(e.media.poster) : undefined}
                      controls
                      preload="metadata"
                      playsInline
                      aria-label={e.media.alt}
                    />
                  )}
                </figure>
              )}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
