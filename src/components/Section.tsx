import type { ReactNode } from "react";

interface Props {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, index, eyebrow, title, lede, children, className = "" }: Props) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__index">{index}</span>
            <span className="eyebrow__rule" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="section__title">{title}</h2>
          {lede && <p className="section__lede">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
