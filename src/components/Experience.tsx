import React from "react";
import { TIMELINE_EXPERIENCE } from "../data";
import { Award, Briefcase, Calendar, ChevronRight, Trophy } from "lucide-react";
import { motion } from "motion/react";

export default function Experience() {
  return (
    <section id="timeline" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-light text-3xl sm:text-4xl text-zinc-400 tracking-tight">
            Timeline of <span className="font-bold text-white">Experience & Honors</span>
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-xs sm:text-sm font-sans">
            Chronological documentation of collegiate hackathons, live deployments, and software engineering roles.
          </p>
        </div>

        {/* Minimalist Vertical Timeline Track */}
        <div id="timeline-track-container" className="relative border-l border-zinc-900 ml-4 sm:ml-6 md:ml-32 space-y-12 pb-8">
          {TIMELINE_EXPERIENCE.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              id={`timeline-item-${exp.id}`}
              className="relative pl-6 sm:pl-8 group"
            >
              {/* Year marker displayed on the far left for medium devices, or inline for small ones */}
              <div id={`timeline-year-${exp.id}`} className="hidden md:block absolute -left-32 top-0.5 text-right w-24">
                <span className="font-mono text-zinc-500 font-medium text-sm block">
                  {exp.year}
                </span>
                {exp.badge && (
                  <span className="text-[10px] text-indigo-400/80 font-mono block mt-1">
                    Award Winner
                  </span>
                )}
              </div>

              {/* Graphical Timeline Node Dot */}
              <div
                id={`timeline-node-${exp.id}`}
                className="absolute -left-2.5 top-1.5 h-5 w-5 bg-zinc-950 border-2 border-zinc-900 group-hover:border-indigo-500 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg"
              >
                <div className="h-1.5 w-1.5 bg-zinc-800 group-hover:bg-indigo-400 rounded-full transition-colors duration-300" />
              </div>

              {/* Event Content Box */}
              <div className="bg-zinc-900/10 hover:bg-zinc-900/20 border border-zinc-900 hover:border-zinc-800 p-5 sm:p-6 rounded-3xl transition-all duration-300 shadow-xl shadow-zinc-950/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    {/* Role Title */}
                    <h3 className="font-display font-semibold text-base sm:text-lg text-white block">
                      {exp.role}
                    </h3>

                    {/* Company/Target */}
                    <p className="text-zinc-500 text-xs font-mono mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  {/* Badging indicator */}
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Mobile year visibility */}
                    <span className="md:hidden inline-flex items-center space-x-1 px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded text-[11px] font-mono">
                      <Calendar className="h-3 w-3" />
                      <span>{exp.year}</span>
                    </span>

                    {exp.badge && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-indigo-500/10 text-indigo-400 border border-indigo-400/20 rounded-md text-[10px] font-mono font-medium">
                        <Trophy className="h-3 w-3 text-indigo-400" />
                        <span>{exp.badge}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullets highlighting proof-of-work achievements */}
                <ul className="space-y-2 mb-6">
                  {exp.description.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="text-zinc-400 text-xs sm:text-sm flex items-start space-x-2">
                      <ChevronRight className="h-4 w-4 text-indigo-500/70 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Bullet Tags applied */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 bg-zinc-950 text-zinc-500 rounded border border-zinc-800/50"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
