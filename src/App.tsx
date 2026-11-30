import Hero from "./components/Hero";
import StatusList from "./components/StatusList";
import Footer from "./components/Footer";
import { currentFocus, nextStep } from "./data/project";

export default function App() {
  return (
    <main className="page">
      <Hero />
      <StatusList />
      <div className="notes">
        <section className="panel note note--focus" aria-labelledby="focus-title">
          <h2 id="focus-title" className="label">Current Focus</h2>
          <p>{currentFocus}</p>
        </section>
        <section className="panel note" aria-labelledby="next-title">
          <h2 id="next-title" className="label">Next</h2>
          <p>{nextStep}</p>
        </section>
      </div>
      <Footer />
    </main>
  );
}
