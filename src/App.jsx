import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

function App() {
const [loading, setLoading] = useState(true);
const [fadeOut, setFadeOut] = useState(false);

useEffect(() => {
  const fadeTimer = setTimeout(() => {
    setFadeOut(true);
  }, 1500);

  const removeTimer = setTimeout(() => {
    setLoading(false);
  }, 2100);

  return () => {
    clearTimeout(fadeTimer);
    clearTimeout(removeTimer);
  };
}, []);

if (loading) {
  return <Loader fadeOut={fadeOut} />;
}

return (
  <div className="app-content">
    <Navbar />
    <Hero />
    <About />
    <Services />
    <Projects />
    <WhyChoose />
    <Testimonials />
    <Stats />
    <Contact />
    <Footer />
    <BackToTop />
  </div>
);
}

export default App;