import Header from "./components/Header";
import Hero from "./components/Hero";
import Metrics from "./components/Metrics";
import About from "./components/About";
import Strengths from "./components/Strengths";
import FeaturedCases from "./components/FeaturedCases";
import DomainMap from "./components/DomainMap";
import Works from "./components/Works";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PhraseBreak from "./components/PhraseBreak";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metrics />
        <About />
        <FeaturedCases />
        <DomainMap />
        <Strengths />
        <Works />
        <Contact />
      </main>
      <Footer />
      <PhraseBreak />
    </>
  );
}
