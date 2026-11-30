import Header from "./components/Header";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Progress from "./components/Progress";
import Roadmap from "./components/Roadmap";
import Devlog from "./components/Devlog";
import Gallery from "./components/Gallery";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import { useEffect } from "react";
import { useReveal } from "./lib/useReveal";

export default function App() {
  useReveal();

  // Direct section links (e.g. /FireWard-progress/#roadmap): the browser's initial hash scroll runs before React has
  // rendered the sections, so scroll once after mount.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Overview />
        <Progress />
        <Roadmap />
        <Devlog />
        <Gallery />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
