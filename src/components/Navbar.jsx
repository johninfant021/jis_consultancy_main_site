import { useEffect, useState } from "react";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import jiLogo from "../assets/optimized/Jis logo.webp";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Operating Models", id: "operating-models" },
    { label: "RTD Model", id: "rtd-model" },
    { label: "Sectors", id: "sectors" },
  ];

  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition ${
        scrolled ? "border-cyan-100 bg-[#e9fbfb] shadow-sm" : "border-cyan-100 bg-[#e9fbfb]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setMenuOpen(false);
          }}
          className="flex items-center gap-3"
          aria-label="JIS Consultancy home"
        >
          <img
            src={jiLogo}
            alt="JIS Consultancy - Professional Recruitment & Training Logo"
            decoding="async"
            className="h-20 w-24 object-contain sm:h-24 sm:w-28"
          />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scroll(id)}
                className="whitespace-nowrap rounded-md px-3 py-2 text-base font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-cyan-900"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scroll("contact")}
          className="hidden items-center gap-2 whitespace-nowrap rounded-md bg-cyan-800 px-5 py-2.5 text-base font-bold text-white transition hover:bg-cyan-700 lg:inline-flex"
        >
          Partner With Us <ArrowRight size={16} />
        </button>

        <button
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-md border border-slate-200 p-2 text-cyan-900 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-cyan-100 bg-[#e9fbfb] px-6 py-4 lg:hidden">
          {links.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scroll(id)}
              className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-base font-bold text-slate-700"
            >
              {label}
              <ChevronRight size={16} className="text-slate-400" />
            </button>
          ))}
          <button
            onClick={() => scroll("contact")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-cyan-800 px-5 py-3 text-base font-bold text-white"
          >
            Partner With Us <ArrowRight size={16} />
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
