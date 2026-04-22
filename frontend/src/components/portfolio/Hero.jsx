import React from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { personalInfo } from "../../mock";

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 glow-emerald" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-zinc-950 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full py-20">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-300 text-xs font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            {personalInfo.availability}
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-50 leading-[1.05]">
            {personalInfo.name.split(" ")[0]}
            <br />
            <span className="text-zinc-500">{personalInfo.name.split(" ")[1]}</span>
            <span className="text-emerald-400">.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl">
            <span className="text-zinc-200 font-medium">Frontend Developer</span>{" "}
            <span className="text-zinc-600">•</span>{" "}
            <span className="text-zinc-200 font-medium">MERN Stack</span>{" "}
            <span className="text-zinc-600">•</span>{" "}
            <span className="text-zinc-200 font-medium">AI-powered SaaS</span>
          </p>

          <p className="mt-4 text-zinc-400 max-w-xl leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              onClick={() => scrollTo("#projects")}
              className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold h-11 px-5 group"
            >
              View Projects
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 px-5 border-zinc-700 bg-zinc-900/40 hover:bg-zinc-800 hover:text-zinc-50 text-zinc-200"
            >
              <a href={personalInfo.resumeUrl} download>
                <Download className="mr-2 w-4 h-4" /> Download Resume
              </a>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-zinc-500 hover:text-emerald-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <div className="h-px w-16 bg-zinc-800" />
            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Try the AI assistant →
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
