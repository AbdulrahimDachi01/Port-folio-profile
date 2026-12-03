import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Education from "./components/Education";
import Philosophy from "./components/Philosophy";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Journey />
        <Education />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
