import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Innovation from "./components/Innovation";
import Technology from "./components/Technology";
import ResearchVisualization from "./components/ResearchVisualization";
import Capabilities from "./components/Capabilities";
import Impact from "./components/Impact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Innovation />
        <Technology />
        <ResearchVisualization />
        <Capabilities />
        <Impact />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
