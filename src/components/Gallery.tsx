import { media } from "../data/project";
import { assetUrl, formatDate } from "../lib/format";
import Section from "./Section";

export default function Gallery() {
  return (
    <Section
      id="media"
      index="05"
      eyebrow="Media"
      title="From the development build"
      lede="Screenshots, clips, and animation previews, shared only when they reflect the real game in development."
    >
      {media.length === 0 ? (
        <div className="empty" data-reveal>
          <svg viewBox="0 0 48 48" aria-hidden="true" className="empty__icon">
            <rect x="5" y="11" width="38" height="26" rx="3" />
            <path d="M20 19l9 5-9 5z" />
            <path d="M5 41h38" />
          </svg>
          <p className="empty__title">Development footage will be shared here as the project progresses.</p>
          <p className="empty__text">No public media yet. Real captures from the game will appear here once they are ready to show.</p>
        </div>
      ) : (
        <ul className="gallery">
          {media.map((m) => (
            <li key={m.id} className="gallery__item" data-reveal>
              <figure>
                {m.type === "image" ? (
                  <img src={assetUrl(m.src)} alt={m.title} loading="lazy" decoding="async" />
                ) : (
                  <video
                    src={assetUrl(m.src)}
                    poster={m.poster ? assetUrl(m.poster) : undefined}
                    controls
                    preload="metadata"
                    playsInline
                    aria-label={m.title}
                  />
                )}
                <figcaption>
                  <span className="gallery__title">{m.title}</span>
                  {m.caption && <span className="gallery__caption">{m.caption}</span>}
                  {m.date && <time dateTime={m.date}>{formatDate(m.date)}</time>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
