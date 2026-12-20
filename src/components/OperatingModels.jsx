import { Reveal } from "./utils";
import aiImage from "../assets/optimized/AI.webp";

function OperatingModels() {
  return (
    <section id="operating-models" className="bg-[#e9fbfb] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-900">
              Operating models
            </p>
            <h2 className="mx-auto mt-4 max-w-5xl text-3xl font-black leading-tight tracking-normal text-cyan-900 sm:text-4xl lg:text-5xl">
              Structured collaboration between academia and industry.
            </h2>
            <p className="mx-auto mt-5 max-w-4xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              JIS fosters collaboration between educational institutions and industry to develop globally relevant skills, enhancing employability and career readiness.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 bg-cyan-900 px-5 py-8 text-white shadow-[0_34px_90px_-58px_rgba(8,51,68,0.9)] sm:mt-12 sm:px-8 sm:py-10 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-8 lg:px-8 lg:py-10 xl:gap-12 xl:px-12 xl:py-12">
            <div className="max-w-4xl lg:max-w-none">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-50 sm:text-sm">
                Operating framework
              </p>
              <h3 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-normal text-white sm:text-4xl lg:text-4xl xl:text-5xl">
                Academic and industry partnership pathways.
              </h3>
              <p className="mt-6 max-w-4xl text-base leading-7 text-cyan-50/90 sm:text-lg sm:leading-8 lg:text-base lg:leading-7 xl:text-lg xl:leading-8">
                Our operating model connects institutional strengths with employer needs through
                structured collaboration opportunities and workforce-focused outcomes.
              </p>
            </div>

            <div className="-mx-3 mt-8 overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_80px_-48px_rgba(0,0,0,0.85)] sm:mx-0 sm:mt-10 sm:rounded-[2.5rem] lg:mt-0 lg:rounded-[2rem] xl:rounded-[2.5rem]">
              <img
                src={aiImage}
                alt="Academic and industry collaboration opportunities"
                width="1693"
                height="929"
                loading="lazy"
                decoding="async"
                className="w-full object-contain"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default OperatingModels;
