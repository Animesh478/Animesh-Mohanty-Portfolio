import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";

import Navbar from "./components/portfolio/Navbar";
import Hero from "./components/portfolio/Hero";
import WhatIBuild from "./components/portfolio/WhatIBuild";
import Projects from "./components/portfolio/Projects";
import Skills from "./components/portfolio/Skills";
import Experience from "./components/portfolio/Experience";
import Contact from "./components/portfolio/Contact";
import Footer from "./components/portfolio/Footer";
import AIAssistant from "./components/portfolio/AIAssistant";

const Portfolio = () => {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <WhatIBuild />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
