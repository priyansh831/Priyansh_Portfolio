import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ContactForm from "./components/ContactForm";
import AnalyticsPanel from "./components/AnalyticsPanel";
import { DEVELOPER_PROFILE } from "./data";
import { Github, Linkedin, Mail, ArrowUp, Code2, Terminal, Cpu } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="portfolio-applet-shell" className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-white antialiased">
      {/* Premium Glass Header Navigation */}
      <Navbar />

      {/* Hero Showcase */}
      <Hero />

      {/* Main Structural Layout Content */}
      <main id="portfolio-main-content">
        
        {/* Skills & Detailed Narrative Bio Grid */}
        <Skills />

        {/* Case Studies Display Grid featuring Operational Simulators */}
        <Projects />

        {/* Chronological Vertical Achievements Map */}
        <Experience />

        {/* Real-time Dynamic Analytics Monitoring Dashboard */}
        <AnalyticsPanel />

        {/* Contact Form resting in MDB collections */}
        <ContactForm />

      </main>

      {/* Professional Social & Architecture Footer */}
      <footer id="portfolio-footer" className="bg-zinc-950 border-t border-zinc-900/80 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-zinc-900 pb-10 mb-10">
            
            {/* Left Side: Brand info */}
            <div className="text-center md:text-left">
              <div className="inline-flex items-center space-x-2">
                <div className="bg-zinc-900 p-2 rounded-lg border border-zinc-800 flex items-center justify-center">
                  <Terminal className="h-4 w-4 text-indigo-400" />
                </div>
                <span className="font-display font-medium text-white tracking-tight">
                  {DEVELOPER_PROFILE.name}<span className="text-indigo-400">.dev</span>
                </span>
              </div>
              <p className="text-zinc-500 text-xs mt-2 font-mono">
                Crafting robust architectural APIs & modular client dashboards
              </p>
            </div>

            {/* Middle Side: Action links */}
            <div className="flex items-center space-x-6">
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                id="footer-github-link"
                className="text-zinc-400 hover:text-white transition-colors"
                title="GitHub Repository Host"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href={DEVELOPER_PROFILE.linkedinUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                id="footer-linkedin-link"
                className="text-zinc-300 hover:text-indigo-400 transition-colors"
                title="Professional LinkedIn Network"
              >
                <Linkedin className="h-5 w-5" />
              </a>

              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                id="footer-mail-link"
                className="text-zinc-300 hover:text-white transition-colors"
                title="Email Direct Channel"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            {/* Right Side: Back to top */}
            <div>
              <button
                onClick={scrollToTop}
                id="footer-scroll-top-btn"
                className="p-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 rounded-xl transition-all hover:shadow-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                title="Return to fold"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-zinc-600 gap-4">
            <div>
              &copy; {new Date().getFullYear()} Priyansh. All rights reserved. Registered MERN Architecture.
            </div>
            <div className="flex items-center space-x-2">
              <Cpu className="h-3 w-3 text-indigo-500" />
              <span>Full-Stack Platform compiled seamlessly via Node JS</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
