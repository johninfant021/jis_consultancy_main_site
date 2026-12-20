import { ArrowRight, Star } from "lucide-react";
import { Reveal } from "./utils";
import heroBg from "../assets/optimized/hero-bg.webp";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-cyan-900 text-white">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        width="1600"
        height="1067"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,51,68,0.94)_0%,rgba(14,116,144,0.82)_48%,rgba(14,116,144,0.34)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(34,211,238,0.22),transparent_32%),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:auto,64px_64px,64px_64px]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-0">
        <div className="w-full max-w-3xl py-4 sm:py-6">
          <Reveal>
            <div className="mb-6 sm:mb-5">
              <span className="inline-flex max-w-full items-center gap-2 rounded-md border border-white bg-white px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.14em] text-[#007f8f] shadow-sm sm:text-xs sm:tracking-[0.18em]">
                <Star size={14} fill="currentColor" /> Network of Excellence{" "}
                <Star size={14} fill="currentColor" />
              </span>
              <h1 className="mt-4 sm:mt-3 max-w-3xl text-3xl font-black leading-[1.12] tracking-normal text-cyan-100 sm:text-5xl lg:text-6xl">
                Industry academia collaboration{" "}
                <span className="mt-3 block text-base font-bold leading-snug text-white sm:text-xl lg:text-2xl">
                  Recruit, train &amp; deploy industry-ready professionals
                </span>
              </h1>
            </div>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-6 max-w-xl text-sm leading-6 text-slate-200 sm:mt-6 sm:max-w-2xl sm:text-lg sm:leading-8">
JIS Consultancy builds strong partnerships between educational institutions and industry leaders to develop skilled, future-ready professionals equipped to succeed in evolving global markets.            </p>
          </Reveal>

          <Reveal delay={250}>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
              <a
                href="#contact"
                className="inline-flex w-auto max-w-full items-center justify-center gap-2 rounded-md bg-cyan-700 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-600 focus-visible:outline-white sm:px-6 sm:py-3 sm:text-sm"
              >
                Build Your Talent Pipeline <ArrowRight size={16} />
              </a>
              <a
                href="#operating-models"
                className="inline-flex w-auto max-w-full items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/15 focus-visible:outline-white sm:px-6 sm:py-3 sm:text-sm"
              >
                See How Our Model Works <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.14em] text-white/90 sm:mt-8 sm:text-sm sm:tracking-[0.18em]">
              Building tomorrow's workforce
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Hero;
