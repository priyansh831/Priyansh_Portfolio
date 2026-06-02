import React, { useState, useEffect } from "react";
import { Terminal, Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { DEVELOPER_PROFILE } from "../data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Timeline", href: "#timeline" },
    { name: "Admin Stats", href: "#analytics-demo" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/60 shadow-lg"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div id="navbar-logo-container" className="bg-gradient-to-tr from-indigo-500 to-violet-600 p-2 rounded-lg flex items-center justify-center">
              <Terminal id="navbar-logo-icon" className="h-5 w-5 text-white" />
            </div>
            <span id="navbar-logo-text" className="font-display font-bold text-lg tracking-tight text-white flex items-center space-x-1">
              <span>{DEVELOPER_PROFILE.name}</span>
              <span className="text-indigo-400">.dev</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                id={`nav-link-${link.name.toLowerCase()}`}
                className="text-sm font-medium text-zinc-400 hover:text-white hover:underline decoration-indigo-500 decoration-2 underline-offset-4 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Core Action Social Integrations */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              id="navbar-github-btn"
              className="text-zinc-400 hover:text-white transition-colors"
              title="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              id="navbar-linkedin-btn"
              className="text-zinc-400 hover:text-indigo-400 transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              id="navbar-mail-btn"
              className="bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 hover:text-indigo-300 px-4 py-2 rounded-lg text-sm font-medium border border-indigo-500/20 transition-all duration-300 flex items-center space-x-1"
            >
              <Mail className="h-4 w-4" />
              <span>Hire Me</span>
            </a>
          </div>

          {/* Hamburger Menu Trigger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        id="mobile-drawer-overlay"
        className={`md:hidden absolute top-16 left-0 w-full transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 bg-zinc-950 border-b border-zinc-800 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              id={`mobile-nav-link-${link.name.toLowerCase()}`}
              className="block px-3 py-2 rounded-md text-base font-medium text-zinc-400 hover:text-white hover:bg-zinc-900"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 pb-2 border-t border-zinc-800 flex justify-around">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              id="mobile-github-btn"
              className="flex items-center text-zinc-400 hover:text-white space-x-1"
            >
              <Github className="h-5 w-5" />
              <span>GitHub</span>
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              id="mobile-linkedin-btn"
              className="flex items-center text-zinc-400 hover:text-indigo-400 space-x-1"
            >
              <Linkedin className="h-5 w-5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${DEVELOPER_PROFILE.email}`}
              id="mobile-mail-btn"
              className="flex items-center text-indigo-400 space-x-1"
            >
              <Mail className="h-5 w-5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
