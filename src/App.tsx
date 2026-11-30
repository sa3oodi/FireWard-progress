import Hero from "./components/Hero";
import OverallProgress from "./components/OverallProgress";
import StatusList from "./components/StatusList";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";
import { currentFocus, nextMilestones } from "./data/project";

export default function App() {
  return (
    <main className="page">
      <Hero />
      <OverallProgress />
      <section className="panel note--focus" aria-labelledby="focus-title">
        <h2 id="focus-title" className="label">Current Focus</h2>
        <p className="focus__text">{currentFocus}</p>
      </section>
      <StatusList />
      <section className="panel" aria-labelledby="next-title">
        <div className="panel__head">
          <h2 id="next-title" className="label">Next Milestones</h2>
          <span className="panel__hint">Goals, not promises</span>
        </div>
        <ul className="milestones">
          {nextMilestones.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      <Roadmap />
      <Footer />
    </main>
  );
}
