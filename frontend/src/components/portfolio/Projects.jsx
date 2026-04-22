import React from "react";
import { ArrowUpRight, Github, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { projects } from "../../mock";

const StackBadge = ({ label }) => (
  <Badge
    variant="outline"
    className="border-zinc-700 bg-zinc-900/60 text-zinc-300 font-mono text-[11px] font-normal"
  >
    {label}
  </Badge>
);

const FeaturedProject = ({ project }) => (
  <div className="group rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 to-zinc-900/40 overflow-hidden card-lift">
    <div className="grid lg:grid-cols-2 gap-0">
      <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden bg-zinc-900">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-zinc-950/40 to-transparent" />
        <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono uppercase tracking-wider">
          Featured
        </div>
      </div>

      <div className="p-8 lg:p-10 flex flex-col">
        <div className="text-xs font-mono text-zinc-500 mb-2">Flagship project</div>
        <h3 className="text-2xl lg:text-3xl font-bold text-zinc-50 tracking-tight">
          {project.title}
        </h3>
        <p className="text-emerald-400/90 text-sm mt-1">{project.subtitle}</p>

        <div className="mt-6 space-y-4 text-sm">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
              Problem
            </div>
            <p className="text-zinc-300 leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
              Solution
            </div>
            <p className="text-zinc-300 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <ul className="mt-5 grid sm:grid-cols-2 gap-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <StackBadge key={s} label={s} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold"
          >
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Demo <ArrowUpRight className="ml-1.5 w-4 h-4" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800 hover:text-zinc-50 text-zinc-200"
          >
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              <Github className="mr-1.5 w-4 h-4" /> GitHub
            </a>
          </Button>
        </div>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <div className="group rounded-2xl border border-zinc-800 bg-zinc-950/60 overflow-hidden card-lift flex flex-col">
    <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
    </div>
    <div className="p-6 flex flex-col flex-1">
      <h3 className="text-lg font-semibold text-zinc-50 tracking-tight">
        {project.title}
      </h3>
      <p className="text-emerald-400/80 text-xs mt-1">{project.subtitle}</p>
      <p className="mt-3 text-sm text-zinc-400 leading-relaxed flex-1">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <StackBadge key={s} label={s} />
        ))}
      </div>
      <div className="mt-5 flex items-center gap-4 text-sm">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-zinc-200 hover:text-emerald-400 transition-colors"
        >
          Live <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <Github className="w-3.5 h-3.5" /> Code
        </a>
      </div>
    </div>
  </div>
);

const Projects = () => {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
            // projects
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-50 tracking-tight">
              Selected work.
            </h2>
            <p className="text-zinc-400 max-w-md text-sm">
              A mix of SaaS products, full-stack builds and AI-integrated
              experiences I've shipped.
            </p>
          </div>
        </div>

        {featured && <FeaturedProject project={featured} />}

        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
