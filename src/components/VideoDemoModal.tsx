import React, { useState, useEffect } from "react";
import { X, Play, Pause, ChevronRight, ChevronLeft, Sliders, Monitor, Smartphone, MessageSquare, Volume2, ShieldCheck, Mail, AlertTriangle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface VideoDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoDemoModal({ isOpen, onClose }: VideoDemoModalProps) {
  const [playerMode, setPlayerMode] = useState<"walkthrough" | "custom_video">("walkthrough");
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"); // Reliable sample mp4

  const playSteps = [
    {
      title: "The Windshield Privacy Risk",
      speaker: "Priyansh Garg",
      text: "Leaving your phone number on your windshield when parked is a massive privacy risk.",
      visualType: "risk",
      subText: "Exposing personal contact coordinates leads to data harvesting, spam, and stalking.",
      icon: AlertTriangle,
      color: "from-rose-600/35 to-zinc-950"
    },
    {
      title: "The Blockage Nightmare",
      speaker: "Priyansh Garg",
      text: "...but blocking someone with no way to contact you is a nightmare!",
      visualType: "nightmare",
      subText: "Towing costs, angry situations, and high friction can block entire hospital routes or access gates.",
      icon: Smartphone,
      color: "from-amber-600/35 to-zinc-950"
    },
    {
      title: "Introducing Smart Tag",
      speaker: "Project Overview",
      text: "That's why I built Smart Tag, which is a privacy-preserving emergency communication system.",
      visualType: "landing",
      subText: "A MERN-stack platform that coordinates anonymous observer routing directly using Gemini AI.",
      icon: Sparkles,
      color: "from-indigo-600/35 to-zinc-950"
    },
    {
      title: "Secure Owner Login",
      speaker: "Owner Authentication",
      text: "First, the vehicle owner clicks on Owner Login. There is secure 'Login with Google' or direct simulation bypass.",
      visualType: "login",
      subText: "Integrates standard Google OAuth paths to lock token registries to authorized owners.",
      icon: ShieldCheck,
      color: "from-teal-600/35 to-zinc-950"
    },
    {
      title: "Registering the Vehicle Details",
      speaker: "Owner Dashboard",
      text: "Now, the owner fills in details like their vehicle plate number, email id, and emergency contact number.",
      visualType: "register",
      subText: "The system registers the data and automatically prepares an associated unique cryptographic tag mapping.",
      icon: Sliders,
      color: "from-purple-600/35 to-zinc-950"
    },
    {
      title: "Unique QR Code Generation",
      speaker: "Your Smart Tag",
      text: "Once created, the system generates a secure QR sticker which the owner prints and sticks on their windshield.",
      visualType: "qr",
      subText: "All critical parameters are hashed out, so no phone numbers are visible on the physical QR card.",
      icon: Monitor,
      color: "from-indigo-600/35 to-zinc-950"
    },
    {
      title: "Bystander Scanning Screen",
      speaker: "Bystander View",
      text: "In an emergency, any bystander scans the QR. Our secure page loads instantly, offering immediate alert options.",
      visualType: "scanned",
      subText: "Options include pre-drafted instant SMS pings, custom translated text boxes, or reporting camera damage.",
      icon: MessageSquare,
      color: "from-violet-600/35 to-zinc-950"
    },
    {
      title: "AI Analysis & Damage Estimation",
      speaker: "Gemini AI Automation",
      text: "Bystanders can upload photos of vehicle dents. Gemini AI estimates damage and cross-checks claim validation immediately.",
      visualType: "ai_damage",
      subText: "Automates incident reports and translates foreign visitor messages to the owner's chosen dialect.",
      icon: Sparkles,
      color: "from-cyan-600/35 to-zinc-950"
    },
    {
      title: "Instant Secure Notification",
      speaker: "Secure Notification Router",
      text: "We dispatch custom, translated alerts directly to the owner via secure server channels.",
      visualType: "notified",
      subText: "Owner is alerted instantly via SMS & Email. Passersby cannot extract the owner's phone number.",
      icon: Mail,
      color: "from-emerald-600/35 to-zinc-950"
    }
  ];

  // Auto playback interval for walkthrough
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && playerMode === "walkthrough") {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= playSteps.length - 1) {
            return 0; // Loop back
          }
          return prev + 1;
        });
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playerMode, playSteps.length]);

  if (!isOpen) return null;

  const activeStepInfo = playSteps[currentStep];
  const StepIcon = activeStepInfo.icon;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl shadow-indigo-950/25 flex flex-col md:flex-row h-[550px]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 text-zinc-400 hover:text-white bg-zinc-950/60 border border-zinc-800 hover:border-zinc-700 rounded-full transition-all cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Player Screen section */}
          <div className="flex-1 bg-zinc-950 relative flex flex-col justify-between overflow-hidden border-b md:border-b-0 md:border-r border-zinc-800">
            {/* Header telemetry info bar */}
            <div className="p-4 flex justify-between items-center bg-gradient-to-b from-zinc-950 to-transparent z-10 absolute inset-x-0 top-0">
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400 bg-zinc-900/60 p-1.5 rounded border border-zinc-800 flex items-center gap-1.5">
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
                </span>
                <span>Smart Tag Demo Player</span>
              </span>
              <div className="flex text-[9px] font-mono gap-2 text-zinc-500">
                <span className={playerMode === "walkthrough" ? "text-indigo-400 font-bold" : ""}>SIMULATED</span>
                <span>/</span>
                <span className={playerMode === "custom_video" ? "text-indigo-400 font-bold" : ""}>LIVE STREAM</span>
              </div>
            </div>

            {/* Main Stage Display */}
            <div className="flex-1 flex items-center justify-center relative bg-zinc-950">
              {playerMode === "walkthrough" ? (
                // MODE A: Interactive walk-through slideshow with beautiful stylized schemas
                <div className={`absolute inset-0 bg-gradient-to-b ${activeStepInfo.color} p-6 flex flex-col justify-center items-center transition-all duration-700`}>
                  {/* Speaker watermark badge */}
                  <div className="absolute top-16 left-6 text-[9px] font-mono text-zinc-500 bg-zinc-950/40 px-2 py-1 rounded border border-zinc-800/40 flex items-center gap-1">
                    <Volume2 className="h-3 w-3 text-indigo-400" />
                    <span>NARRATION VOICE ACTIVE</span>
                  </div>

                  {/* Schema graphics placeholder representing the steps */}
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-sm aspect-video bg-zinc-900/90 border border-zinc-800/60 rounded-2xl shadow-xl flex flex-col justify-between p-4 relative overflow-hidden group"
                  >
                    {/* Visual schema illustration elements */}
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <div className="flex items-center space-x-2">
                        <StepIcon className="h-4 w-4 text-indigo-400" />
                        <span className="text-[10px] font-mono uppercase tracking-wider text-white font-bold">{activeStepInfo.title}</span>
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded">STEP {currentStep + 1}/9</span>
                    </div>

                    {/* Step specific unique mockups matching Priyansh's video structure */}
                    <div className="flex-1 flex flex-col justify-center items-center py-3">
                      {activeStepInfo.visualType === "risk" && (
                        <div className="text-center space-y-2">
                          <div className="text-3xl font-mono text-rose-500 font-black animate-pulse">012-345-XXXX</div>
                          <div className="text-[10px] text-zinc-400 font-sans italic">Exposed number on vehicle window</div>
                          <div className="inline-block bg-rose-500/10 border border-rose-500/20 py-1 px-2.5 rounded text-[9px] text-rose-300 font-mono">⚠️ HIGH RISKS OF STALKING & SPAM</div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "nightmare" && (
                        <div className="text-center space-y-2">
                          <div className="text-xs font-mono text-zinc-300 bg-zinc-950 p-2 rounded border border-zinc-800 max-w-xs">
                             ❌ "Blocked! Need emergency clearance immediately! Who is the car owner?"
                          </div>
                          <div className="inline-block bg-amber-500/10 border border-amber-500/20 py-1 px-2.5 rounded text-[9px] text-amber-300 font-mono">🚨 NO EMERGENCY ACCESS PATHWAY</div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "landing" && (
                        <div className="text-center space-y-2">
                          <div className="text-base font-bold text-white tracking-widest font-display uppercase">SMART TAG SYSTEM</div>
                          <div className="text-[10px] text-zinc-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20 inline-block font-mono">
                            MERN + Gemini AI Privacy Core
                          </div>
                          <div className="text-[9px] text-zinc-500 font-mono italic">"Protect your privacy. Never show phone numbers."</div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "login" && (
                        <div className="w-full max-w-xs space-y-2">
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-850 flex items-center justify-between">
                            <span className="text-[10.5px] font-sans text-white font-medium">Secure Login</span>
                            <span className="text-[8.5px] font-mono text-teal-400 border border-teal-400/20 px-1 py-0.5 rounded bg-teal-500/5">AUTHORIZED</span>
                          </div>
                          <div className="w-full py-1.5 bg-indigo-600/40 text-center rounded border border-indigo-500/30 text-[9.5px] font-mono text-white">
                            🔑 Sign in with Google
                          </div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "register" && (
                        <div className="w-full max-w-xs space-y-1.5 text-left">
                          <div className="text-[9.5px] font-mono text-zinc-400">PLATE: <span className="text-white">DL-8C-AA-1234</span></div>
                          <div className="text-[9.5px] font-mono text-zinc-400">PHONE: <span className="text-white">+91 639******4</span></div>
                          <div className="h-1 w-full bg-zinc-950 rounded overflow-hidden">
                            <div className="h-full bg-purple-500 w-3/4 animate-pulse" />
                          </div>
                          <div className="text-[8px] font-mono text-purple-400 uppercase tracking-widest">Enforcing credential hashing...</div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "qr" && (
                        <div className="text-center space-y-2">
                          <div className="p-1 px-4 bg-white rounded-lg inline-block shadow-lg">
                            {/* Visual vector representation of QR */}
                            <div className="w-12 h-12 border-2 border-zinc-950 p-0.5 bg-white grid grid-cols-3 gap-0.5">
                              <div className="bg-zinc-950 rounded-sm"></div>
                              <div className="bg-zinc-950 rounded-sm"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-zinc-950 rounded-sm"></div>
                              <div className="bg-zinc-950 rounded-sm"></div>
                              <div className="bg-zinc-950 rounded-sm"></div>
                              <div className="bg-transparent"></div>
                              <div className="bg-zinc-950 rounded-sm"></div>
                            </div>
                          </div>
                          <div className="text-[9.5px] font-mono text-zinc-400 bg-zinc-950 p-1 rounded border border-zinc-800">
                             Hash: <span className="text-indigo-400">sha256(vehicle-token-123)</span>
                          </div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "scanned" && (
                        <div className="w-full max-w-xs text-left space-y-2">
                          <div className="text-[10px] font-sans text-zinc-300 bg-zinc-950 p-2 rounded border border-zinc-800 flex justify-between items-center">
                            <span>🚗 VEHICLE SCANNED: ABC-123</span>
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-center">
                            <div className="bg-indigo-950/40 p-1 rounded border border-indigo-500/20 text-[8.5px] text-indigo-300 font-mono">🚨 Blocked Me</div>
                            <div className="bg-indigo-950/40 p-1 rounded border border-indigo-500/20 text-[8.5px] text-indigo-300 font-mono">📱 Dispatch SMS</div>
                          </div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "ai_damage" && (
                        <div className="w-full max-w-xs space-y-1.5">
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800 text-left">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[9.5px] font-mono text-cyan-400 font-bold">GEMINI AI RECON</span>
                              <span className="text-[7.5px] font-mono text-zinc-500">Confidence: 96.2%</span>
                            </div>
                            <p className="text-[9px] text-zinc-300 font-sans leading-tight">
                              "Damage detected on right side front bumper. Recommending structural scan."
                            </p>
                          </div>
                          <div className="inline-block bg-cyan-700/10 border border-cyan-400/20 py-0.5 px-2 rounded text-[8.5px] text-cyan-300 font-mono">
                            🤖 Gemini analysis automated
                          </div>
                        </div>
                      )}

                      {activeStepInfo.visualType === "notified" && (
                        <div className="w-full max-w-xs space-y-1.5 text-left">
                          <div className="bg-zinc-950 p-2 rounded border border-indigo-500/30">
                            <span className="text-[8.5px] font-mono text-rose-400 font-bold block">VEHICLE ALERT DIRECT</span>
                            <p className="text-[9px] text-zinc-200 mt-0.5">"Your vehicle blocks the path. Please assist."</p>
                          </div>
                          <div className="bg-emerald-950/40 border border-emerald-500/30 p-1.5 rounded text-center text-[8.5px] text-emerald-400 font-mono">
                            ✓ SMS AND EMAIL ROUTED SECURELY!
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step telemetry footer details */}
                    <div className="text-[9px] font-mono text-zinc-500 border-t border-zinc-800 pt-1.5 text-right flex justify-between uppercase">
                      <span>Telemetry Verified</span>
                      <span className="text-indigo-400 font-bold">Secure Router OK</span>
                    </div>

                    {/* Overlay dynamic glow shine */}
                    <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-tr from-indigo-500/5 via-transparent to-purple-500/5 opacity-40 -z-10" />
                  </motion.div>

                  {/* Subtitles Overlay */}
                  <div className="absolute bottom-12 inset-x-6">
                    <motion.div
                      key={`subtitle-${currentStep}`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-zinc-950/90 border border-zinc-850/60 p-3 rounded-xl shadow-lg text-center max-w-md mx-auto relative overflow-hidden"
                    >
                      <span className="text-[8.5px] font-mono text-indigo-400 uppercase tracking-widest block font-extrabold mb-1">{activeStepInfo.speaker} Speaks:</span>
                      <p className="text-[11px] text-white leading-relaxed font-sans font-medium">
                        "{activeStepInfo.text}"
                      </p>
                      <p className="text-[9px] text-zinc-500 font-mono mt-2 leading-tight">
                        {activeStepInfo.subText}
                      </p>
                      <div className="absolute left-0 bottom-0 h-[2px] bg-indigo-500 w-full rounded-full transition-all duration-[7000ms] animate-progress" />
                    </motion.div>
                  </div>
                </div>
              ) : (
                // MODE B: Reliable standard HTML5 streaming video player with customizable URL config
                <div className="absolute inset-0 bg-zinc-950 flex flex-col justify-center items-center p-6">
                  <div className="w-full max-w-md aspect-video bg-zinc-900 border border-zinc-805 rounded-xl overflow-hidden relative shadow-2xl">
                    <video
                      src={customVideoUrl}
                      controls
                      autoPlay={isPlaying}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Live indicator overlay */}
                    <span className="absolute top-2 left-2 bg-indigo-600 text-white font-mono text-[8px] px-2 py-0.5 rounded border border-indigo-400">
                      LIVE DIRECT STREAM
                    </span>
                  </div>

                  <div className="w-full max-w-md mt-4 space-y-2">
                    <label className="text-[9.5px] font-mono text-zinc-500 block uppercase">Test with Custom Video URL / Ported Stream:</label>
                    <input
                      type="text"
                      value={customVideoUrl}
                      onChange={(e) => setCustomVideoUrl(e.target.value)}
                      placeholder="Paste any dynamic .mp4 clip link to stream inside portfolio..."
                      className="w-full bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-100 px-3 py-1.5 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-indigo-400 placeholder:text-zinc-600"
                    />
                    <p className="text-[9px] text-zinc-650 leading-relaxed font-sans">
                      Our live media node allows recruiters to stream standard direct video formats. You can replace this payload anytime!
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Playback bar Controls */}
            <div className="p-4 bg-zinc-950 border-t border-zinc-900 flex justify-between items-center z-10">
              {/* Play / Pause button togglers */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors cursor-pointer shadow shadow-indigo-950"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                {playerMode === "walkthrough" && (
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => {
                        setCurrentStep((prev) => (prev > 0 ? prev - 1 : playSteps.length - 1));
                      }}
                      className="p-1 px-1.5 text-zinc-450 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentStep((prev) => (prev < playSteps.length - 1 ? prev + 1 : 0));
                      }}
                      className="p-1 px-1.5 text-zinc-455 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <span className="text-[10px] font-mono text-zinc-500">
                      Step {currentStep + 1} of {playSteps.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Progress Bar Timeline */}
              {playerMode === "walkthrough" && (
                <div className="flex-1 max-w-sm mx-4 bg-zinc-900 h-1 rounded-full overflow-hidden relative">
                  <div
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / playSteps.length) * 100}%` }}
                  />
                </div>
              )}

              {/* Speaker Label details */}
              <div className="text-right">
                <span className="text-[9.5px] text-zinc-500 block uppercase font-mono">Current Scene</span>
                <span className="text-[10px] text-zinc-300 font-sans font-medium block">
                  {playerMode === "walkthrough" ? activeStepInfo.title : "External Stream Target"}
                </span>
              </div>
            </div>
          </div>

          {/* Right sidebar details & features list */}
          <div className="w-full md:w-72 p-6 flex flex-col justify-between self-stretch bg-zinc-900 overflow-y-auto">
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-medium text-sm text-white uppercase tracking-wider">
                  Select Player Feed
                </h3>
                <p className="text-[11px] text-zinc-500 mt-1 font-sans">
                  Choose your prefered demo media format.
                </p>

                {/* Mode Selector buttons */}
                <div className="grid grid-cols-1 gap-2 mt-4">
                  <button
                    onClick={() => {
                      setPlayerMode("walkthrough");
                      setIsPlaying(true);
                    }}
                    className={`p-3 rounded-xl border text-left flex items-center space-x-3 transition-all cursor-pointer ${
                      playerMode === "walkthrough"
                        ? "bg-indigo-600/15 border-indigo-500/30 text-white shadow shadow-indigo-950/20"
                        : "bg-zinc-950/40 border-zinc-800/60 text-zinc-400 hover:border-zinc-850 hover:text-zinc-200"
                    }`}
                  >
                    <Smartphone className="h-4 w-4 shrink-0 text-indigo-400" />
                    <div>
                      <span className="text-xs font-mono font-bold block uppercase tracking-wide">Walkthrough</span>
                      <span className="text-[9.5px] text-zinc-500 block leading-tight mt-0.5">Subtitled app simulation</span>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setPlayerMode("custom_video");
                      setIsPlaying(true);
                    }}
                    className={`p-3 rounded-xl border text-left flex items-center space-x-3 transition-all cursor-pointer ${
                      playerMode === "custom_video"
                        ? "bg-indigo-600/15 border-indigo-500/30 text-white shadow shadow-indigo-950/20"
                        : "bg-zinc-950/40 border-zinc-800/60 text-zinc-400 hover:border-zinc-850 hover:text-zinc-200"
                    }`}
                  >
                    <Monitor className="h-4 w-4 shrink-0 text-indigo-400" />
                    <div>
                      <span className="text-xs font-mono font-bold block uppercase tracking-wide">Live Stream Node</span>
                      <span className="text-[9.5px] text-zinc-500 block leading-tight mt-0.5">Stream direct video/url links</span>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mt-4 block">Key Features Showcased</h4>
                <div className="space-y-3 mt-3">
                  <div className="flex items-start space-x-2.5">
                    <span className="p-1 rounded bg-indigo-500/15 text-indigo-400 text-[10px] font-mono shrink-0">01</span>
                    <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                      <strong className="text-zinc-200 block font-normal">MERN Stack core</strong>
                      Assembled with highly secure REST query buffers & MongoDB.
                    </p>
                  </div>

                  <div className="flex items-start space-x-2.5">
                    <span className="p-1 rounded bg-indigo-500/15 text-indigo-400 text-[10px] font-mono shrink-0">02</span>
                    <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                      <strong className="text-zinc-200 block font-normal">Gemini AI Engine</strong>
                      Automates multilingual message mapping and estimates car body dents.
                    </p>
                  </div>

                  <div className="flex items-start space-x-2.5">
                    <span className="p-1 rounded bg-indigo-500/15 text-indigo-400 text-[10px] font-mono shrink-0">03</span>
                    <p className="text-[11px] text-zinc-400 leading-normal font-sans">
                      <strong className="text-zinc-200 block font-normal">High Privacy Route</strong>
                      Passersby can request calls without harvesting or viewing owner details.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume or redirect link */}
            <div className="pt-4 border-t border-zinc-800 mt-4">
              <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850 flex items-center justify-between">
                <div>
                  <span className="text-[8px] font-mono block text-zinc-650 uppercase">Tested Sandbox Status</span>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold">● ONLINE / STABLE</span>
                </div>
                <span className="text-[9px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 p-1 px-2 rounded">
                  v2.5.0
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
