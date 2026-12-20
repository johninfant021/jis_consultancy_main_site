import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import OperatingModels from "./components/OperatingModels";
import RTDModel from "./components/RTDModel";
import Sectors from "./components/Sectors";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import PrivacyNotice from "./components/PrivacyNotice";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden font-sans">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Services />
        <OperatingModels />
        <RTDModel />
        <Sectors />
        <Contact />
      </main>
      <Footer />
      <PrivacyNotice />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        className={`fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-md bg-cyan-800 text-white shadow-lg shadow-cyan-950/20 transition duration-300 hover:bg-cyan-700 sm:bottom-6 sm:right-6 ${
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={22} />
      </button>
    </div>
  );
}
