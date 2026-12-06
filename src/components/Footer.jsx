import { Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon, Reveal } from "./utils";
import jiLogo from "../assets/optimized/Jis logo.webp";

function Footer() {
  const scroll = (id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

  const columns = [
    {
      title: "Company",
      links: [
        { label: "About", id: "about" },
        { label: "Services", id: "services" },
        { label: "Operating Models", id: "operating-models" },
        { label: "Sectors", id: "sectors" },
        { label: "Contact", id: "contact" },
      ],
    },
    { title: "Sectors", links: ["Aviation", "Safety", "Health", "Hospitality", "Tourism"] },
  ];

  return (
    <footer className="bg-cyan-50 text-cyan-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
        <Reveal>
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={jiLogo}
                alt="JIS Consultancy - Professional Recruitment & Training Logo"
                loading="lazy"
                decoding="async"
                className="h-20 w-24 object-contain sm:h-24 sm:w-28"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
JIS creates a connected ecosystem where talent is identified, trained, and deployed efficiently, ensuring organizations meet workforce demands while individuals achieve career success.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Industry-aligned", "Employer-led", "Deployment-ready"].map((item) => (
                <span key={item} className="rounded-md border border-cyan-100 bg-cyan-50 px-2.5 py-1 text-xs font-bold text-cyan-900">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {columns.map((column, colIndex) => (
            <Reveal key={column.title} delay={colIndex * 80}>
            <div className={column.title === "Sectors" ? "hidden sm:block" : ""}>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-cyan-900">{column.title}</h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link, linkIndex) => (
                  <Reveal key={column.title === "Company" ? link.id : link} delay={linkIndex * 40}>
                  <li>
                    {column.title === "Company" ? (
                      <button
                        onClick={() => scroll(link.id)}
                        className="text-left text-sm text-slate-600 transition hover:text-cyan-900 cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <span className="text-sm text-slate-600">{link}</span>
                    )}
                  </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            </Reveal>
          ))}

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-cyan-900">Connect</h3>
            <ul className="mt-5 space-y-3">
              {[
                { label: "info@jisconsultancy.com", Icon: Mail, href: "mailto:info@jisconsultancy.com" },
                { label: "LinkedIn", Icon: LinkedinIcon, href: "https://linkedin.com/company/jis-consultancy" },
                { label: "Instagram", Icon: InstagramIcon, href: "https://instagram.com/jisconsultancy" },
              ].map(({ label, Icon, href }) => (
                <li key={label}>
                  <a href={href} className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-cyan-900 cursor-pointer">
                    <Icon size={14} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Reveal>

        <div className="border-t border-slate-200"></div>

        <Reveal delay={120}>
        <div className="mt-10 flex min-w-0 flex-col gap-4 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 JIS Consultancy. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <button type="button" className="text-left transition hover:text-cyan-900 cursor-pointer">Privacy Policy</button>
            <button type="button" className="text-left transition hover:text-cyan-900 cursor-pointer">Terms</button>
            <button type="button" className="text-left transition hover:text-cyan-900 cursor-pointer">Cookies</button>
          </div>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}

export default Footer;
