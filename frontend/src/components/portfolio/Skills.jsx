import React from "react";
import { Monitor, Server, Cloud, Wrench } from "lucide-react";
import { skills } from "../../mock";

const iconMap = { Monitor, Server, Cloud, Wrench };

const Skills = () => {
  return (
    <section id="skills" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
            // skills
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-50 tracking-tight">
            Tools of the trade.
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl">
            A pragmatic stack built around React, Node and AWS — chosen for
            shipping real products, not chasing trends.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((group) => {
            const Icon = iconMap[group.iconKey] || Monitor;
            return (
              <div
                key={group.category}
                className="card-lift rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-emerald-400" />
                  </div>
                  <h3 className="font-semibold text-zinc-100 tracking-tight">
                    {group.category}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-2 text-sm text-zinc-300 font-mono"
                    >
                      <span className="text-emerald-500/70">›</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
