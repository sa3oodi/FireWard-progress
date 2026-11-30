import { project } from "../data/project";

export default function Hero() {
  return (
    <header className="hero">
      <p className="badge">
        <span className="badge__dot" aria-hidden="true" />
        {project.stage}
      </p>
      <h1 className="hero__title">{project.name}</h1>
      <p className="hero__subtitle">{project.subtitle}</p>
      <p className="hero__desc">{project.description}</p>
    </header>
  );
}
