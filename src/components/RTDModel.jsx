import { CheckCircle2, Globe2, GraduationCap, MapPin, Rocket, Search } from "lucide-react";
import { Reveal } from "./utils";
import rtdImage from "../assets/optimized/rtd.webp";
import titpEsdpImage from "../assets/optimized/TITP & ESDP.webp";

function RTDModel() {
  const phases = [
    {
      num: "01",
      Icon: Search,
      title: "Recruit",
      desc: "Screen candidates against business requirements, foundational skills, motivation, and role fit.",
      items: ["Skill assessment", "Credential check", "Shortlist"],
    },
    {
      num: "02",
      Icon: GraduationCap,
      title: "Train",
      desc: "Prepare selected candidates through practical, sector-specific programmes shaped around employer needs.",
      items: ["Technical training", "Workplace readiness", "Certification"],
    },
    {
      num: "03",
      Icon: Rocket,
      title: "Deploy",
      desc: "Place trained professionals into live roles with documentation, onboarding, and continuity support.",
      items: ["Documentation", "Onboarding", "Mentoring"],
    },
  ];
  const programmes = [
    {
      Icon: Globe2,
      title: "Technical Intern Training Program (TITP)",
      desc: "A training program aimed at transferring skills for international contribution.",
      label: "Global skill mobility",
    },
    {
      Icon: MapPin,
      title: "Employment for Skill Development Program (ESDP)",
      desc: "A training program aimed at securing workforce within India.",
      label: "Domestic workforce readiness",
    },
  ];

  return (
    <section id="rtd-model" className="bg-cyan-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <div>
              <h2 className="mx-auto max-w-4xl text-3xl font-black leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
                Bridge the hiring-readiness gap with trained professionals
              </h2>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mx-auto mt-5 grid max-w-3xl gap-3 text-center text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              <p>
                JIS reduces hiring costs, shortens time-to-hire, and
                lowers bad-hire risk by delivering trained, role-ready professionals directly into
                your workforce.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="mt-10 overflow-hidden border border-slate-200 bg-white shadow-sm sm:mt-12">
            <div className="grid lg:grid-cols-[0.78fr_1.22fr]">
              <div className="flex flex-col justify-between bg-cyan-900 p-5 text-white sm:p-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    The RTD model
                  </p>
                  <h3 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
                    One Vision. Three Strategic Stages.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    RTD bridges the gap between industry expectations and workforce readiness by
                    preparing candidates before they enter the workplace.
                  </p>
                </div>
                <div className="mt-8 overflow-hidden rounded-2xl border border-white/20 bg-white shadow-[0_34px_70px_-34px_rgba(15,23,42,0.9)] sm:rounded-[2rem]">
                  <img
                    src={rtdImage}
                    alt="Recruit Train Deploy process"
                    width="1000"
                    height="667"
                    loading="lazy"
                    decoding="async"
                    className="w-full bg-white object-cover"
                  />
                </div>
              </div>

              <div className="grid bg-cyan-50 md:grid-cols-3">
                {phases.map(({ num, Icon, title, desc, items }, index) => (
                  <article
                    key={title}
                    className="relative flex min-h-0 flex-col border-b border-slate-200 p-4 sm:p-6 md:min-h-[18rem] md:border-b-0 md:border-r md:last:border-r-0"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan-900 text-white sm:h-12 sm:w-12">
                        <Icon size={21} className="sm:h-[23px] sm:w-[23px]" />
                      </div>
                      <span aria-hidden="true" className="text-3xl font-black leading-none text-cyan-100 sm:text-4xl">{num}</span>
                    </div>

                    <div className="mt-4 sm:mt-6">
                      <p className="hidden text-xs font-black uppercase tracking-[0.18em] text-cyan-900 md:block">
                        Stage {num}
                      </p>
                      <h3 className="text-2xl font-bold text-cyan-900 sm:mt-2 sm:text-3xl">{title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600 sm:mt-4 sm:leading-7">{desc}</p>
                    </div>

                    <div className="mt-4 pt-4 sm:mt-6 sm:pt-5">
                      <div className="h-px bg-slate-200" />
                      <div className="mt-3 grid gap-1.5 sm:mt-4 sm:gap-2">
                        {items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"
                          >
                            <CheckCircle2 size={15} className="text-cyan-900" /> {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {index < phases.length - 1 && (
                      <div className="absolute right-[-0.75rem] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rotate-45 border-r border-t border-slate-200 bg-cyan-50 md:block" />
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-16 overflow-hidden bg-cyan-950 text-white shadow-[0_28px_80px_-48px_rgba(8,51,68,0.9)]">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <p className="inline-flex border border-cyan-300/30 bg-white/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-cyan-100">
                    Training programmes
                  </p>
                  <h3 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-normal sm:text-4xl">
                    Two training pathways for global and domestic workforce needs.
                  </h3>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-cyan-50/80 sm:text-base">
                    JIS connects industry demand with focused training programs that prepare
                    candidates for international contribution and India's workforce requirements.
                  </p>
                </div>

                <div className="mt-8 grid gap-3 text-sm font-semibold text-cyan-50/90 sm:grid-cols-2">
                  <span className="border-l-2 border-cyan-300 pl-3">International mobility</span>
                  <span className="border-l-2 border-amber-300 pl-3">India workforce readiness</span>
                </div>
              </div>

              <div className="relative min-h-[18rem] bg-cyan-900 shadow-[inset_28px_0_55px_-34px_rgba(8,51,68,0.95),inset_0_-28px_55px_-38px_rgba(8,51,68,0.9)] sm:min-h-[25rem] lg:min-h-full lg:shadow-[-34px_0_70px_-32px_rgba(8,51,68,0.95),inset_28px_0_55px_-34px_rgba(8,51,68,0.95),inset_0_-28px_55px_-38px_rgba(8,51,68,0.9)]">
                <img
                  src={titpEsdpImage}
                  alt="TITP and ESDP training program"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover shadow-[0_26px_70px_-36px_rgba(8,51,68,0.95)]"
                />
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-cyan-950/80 via-cyan-950/35 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,51,68,0.88)_0%,rgba(8,51,68,0.22)_45%,rgba(8,51,68,0.05)_100%)] lg:bg-[linear-gradient(90deg,rgba(8,51,68,0.72)_0%,rgba(8,51,68,0.12)_45%,rgba(8,51,68,0)_100%)]" />
              </div>
            </div>

            <div className="grid border-t border-white/10 bg-white text-cyan-950 md:grid-cols-2">
              {programmes.map(({ Icon, title, desc, label }, index) => (
                <Reveal key={title} delay={index * 100}>
                <article
                  className={`relative p-6 sm:p-8 ${
                    index === 0 ? "border-b border-slate-200 md:border-b-0 md:border-r" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-white ${
                        index === 0 ? "bg-cyan-900" : "bg-amber-500"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <p
                        className={`text-xs font-black uppercase tracking-[0.16em] ${
                          index === 0 ? "text-cyan-700" : "text-amber-700"
                        }`}
                      >
                        {label}
                      </p>
                      <h4 className="mt-2 text-2xl font-black tracking-normal text-cyan-950">
                        {title}
                      </h4>
                    </div>
                  </div>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">{desc}</p>
                </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default RTDModel;
