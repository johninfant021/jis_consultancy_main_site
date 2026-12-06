import { BadgeCheck, Building2, Network } from "lucide-react";
import { Reveal } from "./utils";
import aboutImage from "../assets/optimized/about.webp";

function About() {
  const highlights = [
    { Icon: BadgeCheck, label: "Screened candidates" },
    { Icon: Building2, label: "Employer-ready training" },
    { Icon: Network, label: "Deployment support" },
  ];

  return (
    <section
      id="about"
      className="bg-[linear-gradient(135deg,#f8fdff_0%,#e4f8f8_48%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-900">
                Why JIS
              </p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
                We connect industry demand with career-ready talent.
              </h2>
              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                JIS brings recruitment, practical training, and deployment into one clear workforce
                system, helping companies hire prepared talent faster.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {highlights.map(({ Icon, label }, index) => (
                  <Reveal key={label} delay={index * 80} direction="up">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-cyan-900 text-white">
                      <Icon size={20} />
                    </span>
                    <p className="text-sm font-black leading-5 text-cyan-900">{label}</p>
                  </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={180} direction="left">
            <div className="relative px-0 pb-8 pt-4 sm:px-8 sm:pb-10 sm:pt-6">
              <div className="absolute left-4 right-8 top-0 h-[82%] rounded-[42%_58%_48%_52%/34%_38%_62%_66%] bg-[linear-gradient(135deg,rgba(8,51,68,0.18),rgba(14,116,144,0.24)_48%,rgba(236,254,255,0.82))]" />
              <div className="absolute bottom-5 left-[12%] right-[10%] h-12 rounded-full bg-cyan-900/25 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem_2rem_2.4rem_2.4rem] bg-white shadow-[0_34px_70px_-38px_rgba(8,51,68,0.78)] ring-1 ring-cyan-100">
                <img
                  src={aboutImage}
                  alt="About JIS workforce solutions"
                  loading="lazy"
                  decoding="async"
                  className="h-[22rem] w-full object-cover sm:h-[28rem]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
