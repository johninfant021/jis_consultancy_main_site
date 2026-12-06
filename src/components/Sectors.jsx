import { HardHat, HeartPulse, Plane, ShieldCheck, Ship, UtensilsCrossed, MapPin } from "lucide-react";
import { Reveal } from "./utils";
import aviationImg from "../assets/optimized/aviation.webp";
import shippingImg from "../assets/optimized/shipping.webp";
import healthImg from "../assets/optimized/health.webp";
import hospitalityImg from "../assets/optimized/hospitality.webp";
import safetyImg from "../assets/optimized/safety.webp";
import tourismImg from "../assets/optimized/tourism.webp";

function Sectors() {
  const sectors = [
    { Icon: Plane, title: "Aviation", image: aviationImg, desc: "Cabin crew, airport operations, MRO technicians, ground staff, and customer-facing aviation roles." },
    { Icon: Ship, title: "Shipping", image: shippingImg, desc: "Onshore Logistics & Operations, Corporate & Commercial, and Seafaring & Ship Management professionals." },
    { Icon: ShieldCheck, title: "Safety", image: safetyImg, desc: "HSE officers, fire safety specialists, site safety supervisors, and compliance-ready teams." },
    { Icon: HeartPulse, title: "Health", image: healthImg, desc: "Nurses, allied health staff, caregivers, paramedics, and hospital operations talent." },
    { Icon: UtensilsCrossed, title: "Hospitality", image: hospitalityImg, desc: "F&B, front office, housekeeping, guest experience, and hotel operations professionals." },
    { Icon: MapPin, title: "Tourism", image: tourismImg, desc: "Tour guides, travel consultants, hospitality coordinators, customer service, and booking specialists." },
  ];

  return (
    <section
      id="sectors"
      className="border-y border-cyan-100 bg-white bg-[linear-gradient(to_right,rgba(8,145,178,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(8,145,178,0.055)_1px,transparent_1px)] bg-[size:52px_52px] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className="text-mdx font-bold uppercase tracking-[0.18em] text-cyan-900">
            Sectors
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
            Building Talent Pipelines for Growing Industries
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Every sector requires different screening, training, compliance, and onboarding. JIS
            builds role-ready cohorts for operational environments where quality matters from day one.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector, index) => (
            <Reveal key={sector.title} delay={index * 80}>
              <article className="group flex h-full flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={sector.image}
                    alt={`${sector.title} workforce`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-md bg-white text-cyan-900">
                    <sector.Icon size={23} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-black text-cyan-900">{sector.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{sector.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sectors;
