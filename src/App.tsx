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
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:p-3">Skip to content</a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat"><Hero /></div>
          <About />
          <div className="relative">
            <div className="css-particles" />
            <Experience />
          </div>
          <Education />
          <Tech />
          <div className="relative">
            <div className="css-particles css-particles-purple" />
            <Works />
          </div>
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
