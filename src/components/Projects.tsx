import React, { useState } from "react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { ExternalLink, Github, Sparkles, Activity, AlertCircle, CheckCircle, Zap, ShieldAlert, PhoneIncoming, QrCode, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import VideoDemoModal from "./VideoDemoModal";

export default function Projects() {
  const [activePlayDemo, setActivePlayDemo] = useState<string | null>(null);
  const [showVideoDemoModal, setShowVideoDemoModal] = useState(false);

  // SaaS Dashboard Simulation State
  const [dbThreads, setDbThreads] = useState(4);
  const [readRatio, setReadRatio] = useState(75);
  const [queryLatency, setQueryLatency] = useState(12);
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);

  // Smart Vehicle Tag Simulation State
  const [plateNumber, setPlateNumber] = useState("DL-8C-AA-1234");
  const [ownerMessage, setOwnerMessage] = useState("Your vehicle is blocking the hospital emergency exit line. Could you please move it slightly?");
  const [isSmsSent, setIsSmsSent] = useState(false);
  const [smsSendingState, setSmsSendingState] = useState(false);

  const simulateSassLoad = () => {
    setIsSimulatingLoad(true);
    const prevLatency = queryLatency;
    setQueryLatency(Math.floor(Math.random() * 8) + 4);
    setTimeout(() => {
      setIsSimulatingLoad(false);
    }, 850);
  };

  const executeSmsSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSmsSendingState(true);
    setTimeout(() => {
      setSmsSendingState(false);
      setIsSmsSent(true);
      setTimeout(() => setIsSmsSent(false), 8000);
    }, 1200);
  };

  return (
    <section id="projects" className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-light text-3xl sm:text-4xl text-zinc-400 tracking-tight">
            Proof of Work & <span className="font-bold text-white">Impactful Case Studies</span>
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-xs sm:text-sm font-sans max-w-xl mx-auto">
            Interactive, database-connected sandboxes simulating telemetry load patterns, MERN architecture boundaries, and secured bystander APIs.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div id="projects-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {PROJECTS.map((project: Project, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              id={`project-card-${project.id}`}
              className="group bg-zinc-900/15 hover:bg-zinc-900/30 border border-zinc-900/80 hover:border-indigo-500/20 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-zinc-950/40 hover:shadow-indigo-950/5"
            >
              <div>
                {/* Accent Ribbon */}
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] font-semibold tracking-wider px-3 py-1 rounded-full bg-zinc-950 text-indigo-400 border border-zinc-900 uppercase">
                    {project.category}
                  </span>
                  <div className="flex space-x-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-indigo-500/50 transition-colors" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-indigo-400/50 transition-colors" />
                  </div>
                </div>

                {/* Project Titles */}
                <h3 className="font-display font-semibold text-lg sm:text-xl text-white block tracking-tight">
                  {project.title}
                </h3>
                <p className="text-zinc-500 text-xs font-mono mt-1 mb-6">
                  {project.subtitle}
                </p>

                {/* Problem vs. Solution Architectural Layout */}
                <div className="space-y-4 mb-6">
                  <div className="p-3.5 bg-rose-500/5 border border-rose-500/10 rounded-lg flex items-start space-x-3">
                    <AlertCircle className="h-4 w-4 text-rose-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-rose-300 font-bold">The Problem</h4>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{project.problem}</p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-lg flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 font-bold">MERN Solution</h4>
                      <p className="text-xs text-zinc-300 mt-1 leading-relaxed">{project.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Broad Description and Metrics */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Metrics / Highlights */}
                <div className="grid grid-cols-3 gap-2 mb-6 bg-zinc-950/40 p-3 rounded-lg border border-zinc-800/40">
                  {project.metrics.map((metric, i) => (
                    <div key={i} className="text-center border-r border-zinc-800/60 last:border-0 px-1">
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-tight">Key Aspect</p>
                      <p className="text-[11px] font-sans font-medium text-white truncate mt-0.5">{metric}</p>
                    </div>
                  ))}
                </div>

                {/* Tech Stack badging */}
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 bg-zinc-950 text-zinc-400 border border-zinc-800/60 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs and Sandbox Runner Integration */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-zinc-900">
                <button
                  onClick={() => setActivePlayDemo(activePlayDemo === project.id ? null : project.id)}
                  id={`live-demo-toggle-${project.id}`}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all cursor-pointer hover:shadow-xl hover:shadow-indigo-500/20 active:scale-98"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{activePlayDemo === project.id ? "Close Sandbox" : "⚡ Launch Sandbox Simulator"}</span>
                </button>

                {project.id === "smart-vehicle-tag" && (
                  <button
                    onClick={() => setShowVideoDemoModal(true)}
                    id="watch-video-demo-trigger"
                    className="flex-1 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all cursor-pointer hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-500/40 active:scale-98"
                  >
                    <Play className="h-3 w-3 text-indigo-400" />
                    <span>Watch Demo Video</span>
                  </button>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  id={`github-repo-link-${project.id}`}
                  className="bg-zinc-950 hover:bg-zinc-900/60 text-zinc-350 hover:text-white border border-zinc-900 hover:border-zinc-800 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Repo Code</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Sandbox Simulator UI Drawer */}
        <AnimatePresence>
          {activePlayDemo && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              id="active-demo-container"
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden mb-16 relative"
            >
              <div className="absolute top-2 right-2 flex items-center space-x-2 font-mono text-[9px] text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-400/20 uppercase">
                <Zap className="h-3 w-3 animate-pulse text-indigo-400" />
                <span>Client Engine Emulator Active</span>
              </div>

              {activePlayDemo === "saas-analytics" ? (
                /* SIMULATOR 1 - SAAS REAL-TIME VISUALIZER */
                <div id="demo-saas-analytics">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                    💻 SaaS Telemetry Dashboard Simulator
                  </h3>
                  <p className="text-xs text-zinc-400 mb-6">
                    Adjust the interactive system sliders below to change database connection pool states and see how our UI controller calculates routing latency.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Controls Column */}
                    <div className="space-y-4 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                      <h4 className="text-xs font-mono font-bold uppercase text-zinc-400 border-b border-zinc-800 pb-2">
                        Control variables
                      </h4>
                      
                      {/* Control 1 */}
                      <div>
                        <label className="text-xs font-mono flex justify-between text-zinc-300">
                          <span>Active Query Pool</span>
                          <span className="text-indigo-400 font-bold">{dbThreads} Connectors</span>
                        </label>
                        <input
                          type="range"
                          min="1"
                          max="16"
                          value={dbThreads}
                          onChange={(e) => setDbThreads(Number(e.target.value))}
                          id="range-db-threads"
                          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer mt-1 accent-indigo-500"
                        />
                      </div>

                      {/* Control 2 */}
                      <div>
                        <label className="text-xs font-mono flex justify-between text-zinc-300">
                          <span>Read Ratio vs Write</span>
                          <span className="text-indigo-400 font-bold">{readRatio}% Read</span>
                        </label>
                        <input
                          type="range"
                          min="10"
                          max="95"
                          value={readRatio}
                          onChange={(e) => setReadRatio(Number(e.target.value))}
                          id="range-read-ratio"
                          className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer mt-1 accent-indigo-500"
                        />
                      </div>

                      {/* Trigger button */}
                      <button
                        onClick={simulateSassLoad}
                        disabled={isSimulatingLoad}
                        id="btn-simulate-db-load"
                        className="w-full py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 hover:text-indigo-300 text-xs font-mono border border-indigo-500/30 rounded transition-colors"
                      >
                        {isSimulatingLoad ? "Executing REST Handshake..." : "Push Random Payload Trace"}
                      </button>
                    </div>

                    {/* Gauge Metrics Displays */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Latency card */}
                      <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-center flex flex-col justify-center">
                        <Activity className={`mx-auto h-5 w-5 mb-2 ${isSimulatingLoad ? "text-violet-400 animate-spin" : "text-indigo-400"}`} />
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">API Latency</span>
                        <span className="text-2xl font-display font-medium text-white block mt-1">
                          {isSimulatingLoad ? "..." : `${queryLatency + (dbThreads * 1.5) - (readRatio * 0.05) > 1 ? (queryLatency + (dbThreads * 1.5) - (readRatio * 0.05)).toFixed(1) : "1.2"} ms`}
                        </span>
                      </div>

                      {/* Connection overhead card */}
                      <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-center flex flex-col justify-center">
                        <Zap className="mx-auto h-5 w-5 mb-2 text-indigo-400" />
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">Throughput</span>
                        <span className="text-2xl font-display font-medium text-white block mt-1">
                          {isSimulatingLoad ? "..." : `${(dbThreads * 23.4 + readRatio * 1.8).toFixed(0)} req/s`}
                        </span>
                      </div>
                    </div>

                    {/* Chart / Performance visualizer */}
                    <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono text-zinc-300 uppercase">Live Queue Distribution</span>
                        <span id="load-status-dot" className="flex h-1.5 w-1.5 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                        </span>
                      </div>

                      {/* Beautiful client-side SVG bar graphics representing real-time allocations */}
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                            <span>Read Buffers (Database)</span>
                            <span>{readRatio}% capacity</span>
                          </div>
                          <div className="w-full bg-zinc-950 h-2 rounded overflow-hidden">
                            <div
                              className="bg-indigo-500 h-full transition-all duration-500"
                              style={{ width: `${readRatio}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                            <span>Mongoose Hydration Queue</span>
                            <span>{dbThreads * 6 > 100 ? 100 : dbThreads * 6}%</span>
                          </div>
                          <div className="w-full bg-zinc-950 h-2 rounded overflow-hidden">
                            <div
                              className="bg-violet-500 h-full transition-all duration-500"
                              style={{ width: `${dbThreads * 6 > 100 ? 100 : dbThreads * 6}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[10px] font-mono text-zinc-400 mb-1">
                            <span>Network Backpressure Overhead</span>
                            <span>{isSimulatingLoad ? "64%" : "12%"}</span>
                          </div>
                          <div className="w-full bg-zinc-950 h-2 rounded overflow-hidden">
                            <div
                              className="bg-indigo-400 h-full transition-all duration-300"
                              style={{ width: isSimulatingLoad ? "64%" : "12%" }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* SIMULATOR 2 - VEHICLE TAG EMERGENCY ALERT */
                <div id="demo-smart-vehicle-tag">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">
                    🛡️ Smart Vehicle Tag - Privacy Emergency Messenger
                  </h3>
                  <p className="text-xs text-zinc-400 mb-6">
                    A secure passerby initiates dynamic SMS alerts without knowing details. Test our secure router below:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Input form */}
                    <form onSubmit={executeSmsSend} className="space-y-4 bg-zinc-950 p-5 rounded-xl border border-zinc-800">
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2">
                        <span className="text-xs font-mono font-bold uppercase text-zinc-400 flex items-center space-x-1.5">
                          <QrCode className="h-4 w-4 text-indigo-400" />
                          <span>Simulated Encrypted QR Scan</span>
                        </span>
                      </div>

                      <div>
                        <label className="text-xs font-mono text-zinc-300 block">License Plate Scanned (Encrypted payload lookup)</label>
                        <input
                          type="text"
                          required
                          value={plateNumber}
                          onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                          id="input-sim-plate"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-sm text-white font-mono mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-mono text-zinc-300 block">Preset Alert Content (To prevent harassment)</label>
                        <select
                          value={ownerMessage}
                          onChange={(e) => setOwnerMessage(e.target.value)}
                          id="select-sim-msg"
                          className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white mt-1 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                        >
                          <option value="Your vehicle is blocking the hospital emergency exit line. Could you please move it slightly?">
                            Blocking Emergency Exit 🚨
                          </option>
                          <option value="Your car headlight remains switched on! Your battery might exhaust soon.">
                            Headlights Left On 💡
                          </option>
                          <option value="Your vehicle window/door was spotted slightly open and needs secure locking.">
                            Securing Window/Door 🔒
                          </option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={smsSendingState}
                        id="btn-trigger-mobile-sms"
                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs rounded transition-all duration-200 uppercase tracking-wider font-bold"
                      >
                        {smsSendingState ? "Encrypting and routing SMS..." : "Dispatch Alert SMS"}
                      </button>
                    </form>

                    {/* Mobil Screen mockup to show routed success */}
                    <div className="flex justify-center flex-col items-center">
                      <div className="relative w-72 bg-zinc-950 border-4 border-zinc-800 rounded-3xl p-4 shadow-xl h-80 flex flex-col justify-between overflow-hidden">
                        {/* Notch */}
                        <div className="absolute top-0 inset-x-0 h-4 bg-zinc-800 rounded-b-xl w-32 mx-auto justify-center" />

                        {/* Screen header */}
                        <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 pt-2 border-b border-zinc-800 pb-1">
                          <span>🔒 Anonymous Broker</span>
                          <span>100% Secure</span>
                        </div>

                        {/* Interactive screen state */}
                        <div className="flex-1 flex flex-col justify-center items-center px-2">
                          <AnimatePresence mode="wait">
                            {isSmsSent ? (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-indigo-950/40 border border-indigo-400/30 rounded-xl p-3 text-left shadow-lg w-full"
                              >
                                <div className="flex items-center space-x-2 text-indigo-400 mb-1">
                                  <PhoneIncoming className="h-3.5 w-3.5 animate-bounce" />
                                  <span className="text-[10px] font-mono font-bold">INCOMING ROUTED SMS</span>
                                </div>
                                <p className="text-[10.5px] text-zinc-200 font-sans leading-relaxed">
                                  "Hello Owner of <span className="font-mono bg-zinc-900 border border-zinc-700/50 px-1 py-0.5 rounded text-white text-[9.5px]">{plateNumber}</span>: {ownerMessage}"
                                </p>
                                <div className="mt-2 text-[9px] text-indigo-400/80 font-mono text-right italic">
                                  Owner's privacy fully protected
                                </div>
                              </motion.div>
                            ) : (
                              <div className="text-center text-zinc-500 text-xs">
                                <ShieldAlert className="h-10 w-10 text-zinc-700 mx-auto mb-2 animate-pulse" />
                                <p className="font-mono">Ready to Route Message</p>
                                <p className="text-[10px] text-zinc-600 mt-1">Submit the scanner alert form to trigger proxy alert message</p>
                              </div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="text-center text-[9px] text-zinc-500 font-mono border-t border-zinc-900 pt-1">
                          Press Home key on completion
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <VideoDemoModal isOpen={showVideoDemoModal} onClose={() => setShowVideoDemoModal(false)} />
    </section>
  );
}
