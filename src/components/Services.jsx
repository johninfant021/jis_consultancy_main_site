import { Award, BookOpen, Globe2, Users } from "lucide-react";
import { Reveal } from "./utils";

function Services() {
  const services = [
    { Icon: Users, title: "Talent Sourcing", desc: "Candidate outreach, screening, shortlisting, and role-fit validation for defined hiring needs." },
    { Icon: BookOpen, title: "Structured Training", desc: "Employer-aligned curriculum across technical, behavioural, language, and workplace readiness modules." },
    { Icon: Award, title: "Certification Support", desc: "Preparation for sector-relevant certifications, compliance expectations, and professional standards." },
    { Icon: Globe2, title: "Global Deployment", desc: "Placement coordination, documentation guidance, relocation readiness, and onboarding support." },
  ];

  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-900">
              What we deliver
            </p>
            <h2 className="mx-auto mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
              End-to-end workforce solutions
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Through strategic workforce planning, industry-focused training, and targeted
              placement support, JIS bridges the gap between talent availability and business
              requirements.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 70} className="h-full">
              <article className="flex h-full flex-col border border-cyan-100 bg-[#f8fdfd] p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-cyan-950/10 sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-cyan-900 text-white">
                  <service.Icon size={21} />
                </div>
                <h3 className="mt-6 text-xl font-extrabold leading-tight text-cyan-900">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{service.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
