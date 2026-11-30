import { faq } from "../data/project";
import Section from "./Section";

export default function Faq() {
  return (
    <Section id="faq" index="06" eyebrow="About" title="Frequently asked questions">
      <div className="faq" data-reveal>
        {faq.map((f, i) => (
          <details key={f.q} className="faq__item" open={i === 0}>
            <summary>
              <span>{f.q}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
