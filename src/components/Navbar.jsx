import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import jiLogo from "../assets/optimized/Jis logo.webp";

const LINKS = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Operating Models", id: "operating-models" },
  { label: "RTD Model", id: "rtd-model" },
  { label: "Sectors", id: "sectors" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu and returns focus to its toggle button.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Links are plain #anchors: CSS handles smooth scrolling and the header offset.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled ? "border-cyan-100 bg-[#e9fbfb] shadow-sm" : "border-cyan-100 bg-[#e9fbfb]"
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-cyan-800 text-sm font-bold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>

      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            closeMenu();
          }}
          className="flex items-center gap-3"
          aria-label="JIS Consultancy home"
        >
          <img
            src={jiLogo}
            alt="JIS Consultancy - Professional Recruitment & Training Logo"
            width="336"
            height="224"
            decoding="async"
            className="h-20 w-24 object-contain sm:h-24 sm:w-28"
          />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="whitespace-nowrap rounded-md px-3 py-2 text-base font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-cyan-900"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 whitespace-nowrap rounded-md bg-cyan-800 px-5 py-2.5 text-base font-bold text-white transition hover:bg-cyan-700 lg:inline-flex"
        >
          Partner With Us <ArrowRight size={16} />
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-md border border-slate-200 p-2 text-cyan-900 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="border-t border-cyan-100 bg-[#e9fbfb] px-6 py-4 lg:hidden"
      >
        <ul>
          {LINKS.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={closeMenu}
                className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-base font-bold text-slate-700"
              >
                {label}
                <ChevronRight size={16} className="text-slate-400" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={closeMenu}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-cyan-800 px-5 py-3 text-base font-bold text-white"
        >
          Partner With Us <ArrowRight size={16} />
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
