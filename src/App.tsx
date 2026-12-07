import { MotionConfig } from "framer-motion";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Tech from "./components/sections/Tech";
import Works from "./components/sections/Works";
import { Certifications, Education } from "./components/sections/Credentials";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative bg-primary">
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Works />
          <Tech />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
