import React from "react";
import { LayoutDashboard, Sparkles, ShieldCheck } from "lucide-react";
import { whatIBuild } from "../../mock";

const iconMap = {
  LayoutDashboard,
  Sparkles,
  ShieldCheck,
};

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <div className="mb-14">
    <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
      {eyebrow}
    </div>
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-50 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-zinc-400 max-w-2xl">{subtitle}</p>
    )}
  </div>
);

const WhatIBuild = () => {
  return (
    <section id="build" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="// what I build"
          title="Products, not pages."
          subtitle="Beyond code, I focus on shipping reliable SaaS systems where frontend polish, backend security and AI capability work together."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {whatIBuild.map((item, idx) => {
            const Icon = iconMap[item.iconKey] || LayoutDashboard;
            return (
              <div
                key={item.id}
                className="card-lift group relative rounded-2xl border border-zinc-800 bg-zinc-950/60 p-7 overflow-hidden"
              >
                <div
                  className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-emerald-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                    <Icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="text-xs font-mono text-zinc-600 mb-2">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-50 mb-3 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
