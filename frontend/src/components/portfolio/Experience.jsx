import React from "react";
import { Briefcase, ArrowRight } from "lucide-react";
import { experience } from "../../mock";

const Experience = () => {
  return (
    <section id="experience" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
            // experience
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-50 tracking-tight">
            Where I've worked.
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-4 md:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500/40 via-zinc-800 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id} className="relative pl-14 md:pl-16">
                <div className="absolute left-0 top-2 w-9 h-9 md:w-11 md:h-11 rounded-full border border-emerald-500/40 bg-zinc-950 flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                </div>

                <div className="card-lift rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-50 tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-emerald-400/90 text-sm mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-zinc-500">
                      {exp.period}
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm text-zinc-300 leading-relaxed"
                      >
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-500/70 mt-1 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
