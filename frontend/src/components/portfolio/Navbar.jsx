import React, { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-lg bg-zinc-950/70 border-b border-zinc-800/80"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => handleClick("#home")}
          className="flex items-center gap-2 text-zinc-100 hover:text-emerald-400 transition-colors"
        >
          <span className="w-8 h-8 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-emerald-400" />
          </span>
          <span className="font-semibold tracking-tight">Animesh</span>
          <span className="text-emerald-400">.</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleClick(l.href)}
              className="px-3 py-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors rounded-md"
            >
              {l.label}
            </button>
          ))}
          <Button
            onClick={() => handleClick("#contact")}
            className="ml-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-medium"
          >
            Let's talk
          </Button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-zinc-300 hover:text-zinc-100"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950/95 backdrop-blur-lg">
          <div className="px-6 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleClick(l.href)}
                className="text-left px-3 py-3 text-zinc-300 hover:text-emerald-400 hover:bg-zinc-900/60 rounded-md transition-colors"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
