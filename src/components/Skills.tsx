import React from "react";
import { SKILL_CATEGORIES, DEVELOPER_PROFILE } from "../data";
import { Code2, Palette, FileCode, FileJson, Layout, Server, Cpu, Database, Blocks, Network, Github, Wrench, Globe, Terminal, BrainCircuit, Trophy, Timer } from "lucide-react";
import { motion } from "motion/react";

const ICON_COMPONENTS: Record<string, React.ComponentType<any>> = {
  Code2,
  Palette,
  FileCode,
  FileJson,
  Layout,
  Server,
  Cpu,
  Database,
  Blocks,
  Network,
  Github,
  Wrench,
  Globe,
  Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-zinc-950 text-white relative">
      {/* Background radial effects */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About & Narrative Row */}
        <div id="about-narrative" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 pb-16 border-b border-zinc-800/60">
          
          {/* Narrative Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded text-xs font-mono font-medium uppercase">
              <BrainCircuit className="h-3.5 w-3.5" />
              <span>Full-Stack Engineering Philosophy</span>
            </div>

            <h3 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              Combusting raw complexity into scalable systems.
            </h3>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              {DEVELOPER_PROFILE.aboutText}
            </p>

            {/* Quick stats panel */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/40">
                <span className="font-display font-bold text-lg text-white block">24-Hour</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Coding Sprint Readiness</span>
              </div>
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/40">
                <span className="font-display font-bold text-lg text-white block">MERN</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Architecture Domain</span>
              </div>
              <div className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-800/40">
                <span className="font-display font-bold text-lg text-white block">95%</span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">API Route Precision</span>
              </div>
            </div>
          </motion.div>

          {/* Graphical/Aesthetic Card Representation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative bg-zinc-900/15 p-6 rounded-3xl border border-zinc-900 hover:border-indigo-500/25 transition-all duration-300 shadow-2xl overflow-hidden group backdrop-blur-sm">
              <div className="absolute -top-10 -right-10 h-32 w-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />
              
              {/* Fake coding console mockup */}
              <div className="flex items-center space-x-2 border-b border-zinc-900 pb-3 mb-4">
                <div className="h-2.5 w-2.5 bg-rose-500/80 rounded-full" />
                <div className="h-2.5 w-2.5 bg-amber-500/80 rounded-full" />
                <div className="h-2.5 w-2.5 bg-emerald-500/80 rounded-full" />
                <span className="text-[10px] font-mono text-zinc-600 pl-2">priyansh-stack-check.ts</span>
              </div>

              <div id="coding-profile-console" className="space-y-3 font-mono text-xs text-zinc-300">
                <p className="text-zinc-500">// Initialize portfolio owner profiles</p>
                <p>
                  <span className="text-violet-400">const</span> <span className="text-indigo-300">developer</span> = &#123;
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">name:</span> <span className="text-emerald-400">"{DEVELOPER_PROFILE.name}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">specialty:</span> <span className="text-emerald-400">"MERN Stack"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">focus:</span> <span className="text-emerald-400">"API Craft & Latency Tuning"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">hackathons:</span> [<span className="text-amber-400">"IIT KGP MetaCode"</span>, <span className="text-amber-400">"Microsoft HGB"</span>],
                </p>
                <p className="pl-4">
                  <span className="text-zinc-400">lovesRefactoring:</span> <span className="text-violet-400">true</span>
                </p>
                <p>&#125;;</p>

                <p className="text-zinc-500 mt-4">// Active development runtime logs</p>
                <p className="text-emerald-400 flex items-center space-x-1">
                  <span className="text-emerald-500">▶</span> 
                  <span>MDB Connection: SUCCESSFUL [0.0.0.0:27017]</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>


        {/* Skills Categorized Grid Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="skills-section-heading" className="font-display font-light text-2xl sm:text-3xl text-zinc-400 tracking-tight">
            Comprehensive <span className="font-bold text-white">Technical Stack</span>
          </h2>
          <div className="h-1 w-10 bg-indigo-500 mx-auto mt-3 rounded-full" />
        </div>

        <div id="skills-categories-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              id={`skills-category-card-${catIndex}`}
              className="bg-zinc-900/10 hover:bg-zinc-900/25 border border-zinc-900/80 hover:border-indigo-500/25 rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/[0.01]"
            >
              {/* Category Header */}
              <div className="mb-6">
                <h3 className="font-display font-semibold text-lg text-white block">
                  {category.title}
                </h3>
                <p className="text-zinc-500 text-xs mt-1">
                  {category.description}
                </p>
              </div>

              {/* Skills specific items */}
              <div className="space-y-4">
                {category.skills.map((skill) => {
                  const IconComp = ICON_COMPONENTS[skill.icon] || Code2;
                  return (
                    <div key={skill.name} className="group-skill-item" id={`skill-item-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      <div className="flex items-center justify-between text-xs font-medium mb-1">
                        <span className="text-zinc-300 flex items-center space-x-2">
                          <span className="p-1 px-1.5 bg-zinc-950 border border-zinc-900 text-zinc-400 group-hover:text-indigo-400">
                            <IconComp className="h-3 w-3" />
                          </span>
                          <span>{skill.name}</span>
                        </span>
                        <span className="font-mono text-zinc-500 text-[11px]">{skill.level}% confidence</span>
                      </div>

                      {/* Customized simple progress track */}
                      <div className="w-full bg-zinc-950 h-1.5 rounded-full overflow-hidden border border-zinc-900">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-indigo-400 h-full rounded-full transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
