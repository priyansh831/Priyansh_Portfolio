import React, { useState, useEffect, useRef } from "react";
import { ArrowDown, Mail, FileText, Code2, Database, Shield, Terminal, Cpu, Layers, Sparkles, Activity } from "lucide-react";
import { DEVELOPER_PROFILE } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { jsPDF } from "jspdf";
import myProfileImg from "../assets/images/WhatsApp Image 2026-06-02 at 11.03.10 AM.jpeg";
export default function Hero() {
  const [activeTab, setActiveTab] = useState<"terminal" | "monitor" | "json">("terminal");
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "sys_init: booting priyansh.dev kernel v2.5.0...",
    "connectivity: secured (REST proxy routing active)",
    "status: available for interviews / systems roles",
    "type 'help' or click a command shortcut below to inspect."
  ]);
  const [commandInput, setCommandInput] = useState("");
  const [matrixRainActive, setMatrixRainActive] = useState(false);
  const [cpuUsage, setCpuUsage] = useState(18);
  const [dbLatency, setDbLatency] = useState(24);
  const [memoryUsage, setMemoryUsage] = useState(412);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll helper
  const handleScrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Simulating live system metrics for the monitor tab
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage((prev) => {
        const delta = Math.floor(Math.random() * 15) - 7;
        const next = prev + delta;
        return Math.max(8, Math.min(68, next));
      });
      setDbLatency((prev) => {
        const delta = Math.floor(Math.random() * 9) - 4;
        const next = prev + delta;
        return Math.max(12, Math.min(52, next));
      });
      setMemoryUsage((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        const next = prev + delta;
        return Math.max(398, Math.min(425, next));
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Scrolling terminal to the bottom on line update
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLines]);

  // Matrix code digital rain canvas effect
  useEffect(() => {
    if (!matrixRainActive || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 250;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const katakana = "010101ABCDEFGHIJKLMNOPQRSTUVWXYZ🤖💻⚡🔥🚀";
    const alphabet = katakana.split("");

    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize) + 1;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.12)"; // Dark zinc background with high decay speed
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#6366f1"; // Elegant indigo/violet stream highlights
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        
        // Randomly color some stream heads brighter white/violet for deep texture
        if (Math.random() > 0.95) {
          ctx.fillStyle = "#a5b4fc";
        } else {
          ctx.fillStyle = "#6366f1";
        }

        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [matrixRainActive]);

  // Command submissions handler
  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const formattedPrompt = `guest@priyansh.dev:~$ ${trimmed}`;
    const cleanCmd = trimmed.toLowerCase();

    let outputs: string[] = [];

    switch (cleanCmd) {
      case "help":
        outputs = [
          "Available terminal actions:",
          "  whoami      - Read profile overview & archetype metadata",
          "  hackathons  - High-intensity collegiate contest records",
          "  skills      - Telemetry readout on technical stack",
          "  matrix      - Activate canvas visual stream overlay",
          "  clear       - Clear terminal lines back to empty"
        ];
        break;
      case "whoami":
      case "about":
        outputs = [
          "--- ACCOUNT TELEMETRY ---",
          "User: Priyansh Garg",
          "Class: Full-Stack Systems Engineer & MERN Specialist",
          "Core: Designing performant REST proxy pathways & reactive client layers.",
          "Availability: Immediate deployment to collaborative development suites."
        ];
        break;
      case "hackathons":
      case "awards":
        outputs = [
          "--- HACKATHON RECORDS ---",
          "🏆 MetaCode National Finalist [IIT KGP COMPOSIT 2025]",
          "   Constructed end-to-end sandbox interfaces in intense 24h sprint timelines.",
          "🏆 Microsoft Hack For Green Bharat [Top System Solution]",
          "   Designed carbon visualization platforms using geo-coordinate indexing."
        ];
        break;
      case "skills":
      case "stack":
        outputs = [
          "--- COMPILER READOUT ---",
          "  React 18 / TS : ■■■■■■■■■□  92%",
          "  Tailwind CSS  : ■■■■■■■■■■  95%",
          "  Node / Express: ■■■■■■■■■□  90%",
          "  MongoDB / MDB : ■■■■■■■■□□  85%",
          "  C# / .NET     : ■■■■■■□□□□  65%"
        ];
        break;
      case "matrix":
        outputs = [
          "Overlaying binary stream layout override. Click 'clear' to revert standard logs."
        ];
        setMatrixRainActive(true);
        break;
      case "clear":
        setTerminalLines(["Console logs wiped. Ready. Enter 'help' to start over."]);
        setMatrixRainActive(false);
        setCommandInput("");
        return;
      default:
        outputs = [
          `Command Error: '${trimmed}' not mapped in sandbox firmware.`,
          "Type 'help' to review authorized diagnostic commands."
        ];
    }

    setTerminalLines((prev) => [...prev, formattedPrompt, ...outputs]);
    setCommandInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(commandInput);
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* Background Micro-Grids and Radial Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293706_1px,transparent_1px),linear-gradient(to_bottom,#1f293706_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 h-[450px] w-[450px] bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-72 w-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Core Dual Bento Panel Setup */}
        <div id="hero-bento-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: Visual Brand Header & Bio Info */}
          <div className="lg:col-span-5 text-left space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {/* Profile Picture Frame with Interactive Glamor GLOW */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border border-zinc-900 p-1 bg-zinc-900/10 backdrop-blur-md shadow-2xl group/avatar"
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src="/src/assets/images/WhatsApp Image 2026-06-02 at 11.03.10 AM.jpeg"
                    alt="Priyansh Garg"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
                {/* Micro tech green sensor marker */}
                <span className="absolute bottom-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                {/* Glowing outline element */}
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-transparent to-purple-500/20 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500 -z-10 blur-sm" />
              </motion.div>

              <div className="space-y-2">
                {/* Live Indicator Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center space-x-2 bg-indigo-950/40 border border-indigo-500/10 px-3 py-1 rounded-full text-indigo-300 text-[10px] font-mono"
                >
                  <span className="flex h-1.5 w-1.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Sparkles className="h-3 w-3 text-indigo-400" />
                    <span>MERN Systems Lead</span>
                  </span>
                </motion.div>
                <div className="text-zinc-500 text-xs font-mono">priyansh-kernel-online</div>
              </div>
            </div>

            {/* Display Typography */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-display font-black text-white tracking-tight leading-none"
              >
                Priyansh <span className="font-light text-zinc-400">Garg</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 font-normal block text-2xl sm:text-3xl mt-3 font-mono tracking-wide">
                  builds things that scale.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans max-w-md"
              >
                I coordinate secure client dashboards with low-latency Express pipelines and database clusters. Proven under fire in national algorithm hackathons.
              </motion.p>
            </div>

            {/* Micro Utilities Row */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              {/* Interactive custom pdf resume vector downloader */}
              <button
                onClick={() => {
                  try {
                    const doc = new jsPDF({
                      orientation: "portrait",
                      unit: "mm",
                      format: "a4",
                    });

                    let currentY = 15;
                    const marginX = 18;
                    const contentWidth = 174; // 210 - 2*18
                    const lineSpacing = 4.8;

                    // Setup helpers
                    const addSectionHeader = (title: string) => {
                      if (currentY > 255) {
                        doc.addPage();
                        currentY = 15;
                      }
                      currentY += 4;
                      doc.setFont("Helvetica", "bold");
                      doc.setFontSize(10.5);
                      doc.setTextColor(26, 86, 219); // Royal Blue
                      doc.text(title.toUpperCase(), marginX, currentY);
                      
                      currentY += 2;
                      doc.setDrawColor(26, 86, 219);
                      doc.setLineWidth(0.35);
                      doc.line(marginX, currentY, doc.internal.pageSize.getWidth() - marginX, currentY);
                      currentY += 5.5;
                    };

                    const checkPageEnd = (heightNeeded: number) => {
                      if (currentY + heightNeeded > 278) {
                        doc.addPage();
                        currentY = 15;
                      }
                    };

                    // ---- HEADER ----
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(18);
                    doc.setTextColor(0, 0, 0);
                    doc.text("PRIYANSH GARG", doc.internal.pageSize.getWidth() / 2, currentY, { align: "center" });

                    currentY += 5;
                    doc.setFont("Helvetica", "normal");
                    doc.setFontSize(8.5);
                    doc.setTextColor(60, 60, 60);
                    doc.text("Agra, India | +91 6396703136 | priyanshg753@gmail.com | LinkedIn: linkedin.com/in/priyansh-garg | GitHub: github.com/priyansh831", doc.internal.pageSize.getWidth() / 2, currentY, { align: "center" });
                    currentY += 4;

                    // ---- EDUCATION ----
                    addSectionHeader("EDUCATION");
                    
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("Bachelor of Technology in Computer Science", marginX, currentY);
                    
                    doc.setFont("Helvetica", "italic");
                    doc.text("GLA University, Mathura, CGPA: 7.01", marginX + 90, currentY);
                    currentY += 5.5;

                    // ---- PROJECTS ----
                    addSectionHeader("PROJECTS");

                    // Project 1
                    checkPageEnd(28);
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("Smart Vehicle Tag", marginX, currentY);
                    
                    doc.setFont("Helvetica", "normal");
                    doc.setTextColor(26, 86, 219);
                    doc.text("(https://github.com/priyansh831/Smart-Tag-Project.git)", marginX + 32, currentY);
                    currentY += 4.5;

                    const p1Bullets = [
                      "Developed a full-stack emergency communication system using the MERN stack and Gemini AI to enable privacy-focused interaction between vehicle owners and the public via unique QR codes.",
                      "Integrated Gemini AI to automate vehicle damage analysis and provide real-time message translation for seamless cross-language communication.",
                      "Engineered a secure messaging interface that maintains owner anonymity while ensuring critical alerts (e.g., accidents, parking issues) are delivered instantly.",
                      "Optimized data handling and QR generation logic, resulting in a scalable solution presented at competitive hackathons."
                    ];

                    p1Bullets.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });
                    currentY += 1.5;

                    // Project 2
                    checkPageEnd(24);
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("React Weather API Application", marginX, currentY);
                    
                    doc.setFont("Helvetica", "normal");
                    doc.setTextColor(26, 86, 219);
                    doc.text("(https://github.com/priyansh831/Weather-Forecasting-Website.git)", marginX + 50, currentY);
                    currentY += 4.5;

                    const p2Bullets = [
                      "Developed a real-time weather tracking application using React.js and integration with OpenWeatherMap API.",
                      "Implemented dynamic UI updates based on location search and handled asynchronous API calls efficiently.",
                      "Managed state using React Hooks to provide a seamless user experience."
                    ];

                    p2Bullets.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });
                    currentY += 1.5;

                    // Project 3
                    checkPageEnd(20);
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("Personal Portfolio Website", marginX, currentY);
                    
                    doc.setFont("Helvetica", "normal");
                    doc.setTextColor(26, 86, 219);
                    doc.text("(https://priyansh-portfolio-123.netlify.app/)", marginX + 44, currentY);
                    currentY += 4.5;

                    const p3Bullets = [
                      "Designed and deployed a responsive portfolio using HTML, CSS, and JavaScript with polished visual styles.",
                      "Showcased technical skills and projects with a focus on clean UI/UX and cross-browser compatibility."
                    ];

                    p3Bullets.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });

                    // ---- TRAINING ----
                    addSectionHeader("TRAINING EXPERIENCE");

                    checkPageEnd(18);
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("Angular Stack Trainee | Infosys Springboard 7.0", marginX, currentY);
                    currentY += 4.5;

                    const t1Bullets = [
                      "Engaged in an intensive training program covering the full Angular application lifecycle and component-based architecture.",
                      "Mastered state management and TypeScript integration to build scalable front-end applications."
                    ];

                    t1Bullets.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });
                    currentY += 1.5;

                    checkPageEnd(24);
                    doc.setFont("Helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(0, 0, 0);
                    doc.text("Web Development Intern | 3Skill Training", marginX, currentY);
                    currentY += 4.5;

                    const t2Bullets = [
                      "Completed a two-month intensive internship focused on building practical web development skills and project-based learning.",
                      "Collaborated on professional development tasks aligned with industry expectations to deliver functional web solutions.",
                      "Applied core development principles to real-world scenarios, gaining hands-on experience in a professional environment.",
                      "Certificate ID: ID-INTERN260498."
                    ];

                    t2Bullets.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });

                    // ---- SKILLS ----
                    addSectionHeader("SKILLS");
                    checkPageEnd(22);
                    doc.setFont("Helvetica", "normal");
                    doc.setFontSize(8.5);
                    doc.setTextColor(30, 30, 30);

                    const sks = [
                      { label: "Languages: ", val: "Java, SQL, JavaScript, HTML5, CSS3" },
                      { label: "Frameworks/Libraries: ", val: "React.js, Node.js, Express, Angular (Infosys Certified)" },
                      { label: "Tools/Technologies: ", val: "Git, GitHub" },
                      { label: "Core Fundamentals: ", val: "Data Structures & Algorithms (DSA), Object-Oriented Programming (OOPS), DBMS" },
                      { label: "Soft Skills: ", val: "Effective Communication, Interpersonal Skills and Leadership" }
                    ];

                    sks.forEach(item => {
                      doc.setFont("Helvetica", "bold");
                      doc.text(item.label, marginX, currentY);
                      const lblW = doc.getTextWidth(item.label);
                      doc.setFont("Helvetica", "normal");
                      doc.text(item.val, marginX + lblW, currentY);
                      currentY += lineSpacing;
                    });
                    currentY += 1;

                    // ---- ACHIEVEMENTS ----
                    addSectionHeader("PROFESSIONAL ACHIEVEMENTS/ INSIGHTS");

                    const achs = [
                      "LeetCode & Algorithmic Proficiency: Successfully solved 150+ problems with a focus on Arrays, Strings, and Bit Manipulation, maintaining a consistent streak in competitive programming.",
                      "MetaCode Challenge | IIT Kharagpur: Participated in the prestigious MetaCode challenge hosted by COMPOSIT, competing against top-tier talent in high-pressure algorithmic problem-solving.",
                      "Microsoft Hack For Green Bharat: Shortlisted participant in the national-level hackathon, where worked on sustainable technology solutions.",
                      "Competitive Programming: Regular participant in global contests (Codeforces/LeetCode), consistently sharpening logical reasoning and optimizing time complexity in code."
                    ];

                    achs.forEach(txt => {
                      checkPageEnd(12);
                      doc.setFont("Helvetica", "normal");
                      doc.setFontSize(8.5);
                      doc.setTextColor(50, 50, 50);
                      const lines = doc.splitTextToSize(txt, contentWidth - 6);
                      doc.text("•", marginX + 1, currentY);
                      lines.forEach((line: string) => {
                        doc.text(line, marginX + 5, currentY);
                        currentY += lineSpacing;
                      });
                    });

                    // ---- DECLARATION ----
                    addSectionHeader("DECLARATION");
                    checkPageEnd(10);
                    doc.setFont("Helvetica", "normal");
                    doc.setFontSize(8.5);
                    doc.setTextColor(50, 50, 50);
                    doc.text("I hereby declare that all the above mentioned information is true and correct to the best of my knowledge.", marginX, currentY);

                    doc.save("Priyansh_Garg_Resume.pdf");
                  } catch (pdfErr) {
                    console.error("PDF generation error: ", pdfErr);
                  }
                }}
                id="hero-bento-resume-btn"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-xs font-semibold px-4 py-3 rounded-xl border border-indigo-500/20 shadow-xl shadow-indigo-950/20 transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => handleScrollToSection("#contact")}
                id="hero-bento-contact-btn"
                className="bg-zinc-900/60 hover:bg-zinc-900 text-zinc-300 font-mono text-xs font-semibold px-4 py-3 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all flex items-center space-x-1.5 cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact System</span>
              </button>
            </motion.div>

            {/* Quick Metrics stats badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-zinc-900 max-w-sm"
            >
              <div>
                <div className="text-xl font-bold text-white font-mono">100%</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Anonymous Tags</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white font-mono">&lt;40ms</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Hash Match</div>
              </div>
              <div>
                <div className="text-xl font-bold text-white font-mono">MERN</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Spec Stack</div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: The Interactive "Wow" Simulator Console */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              id="hero-developer-terminal"
              className="bg-zinc-950 border border-zinc-900 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col min-h-[380px] group transition-all hover:border-zinc-800/80"
            >
              {/* Terminal Window Header Title Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-900 relative">
                
                {/* Simulated traffic navigation controls */}
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>

                {/* Tab select engine switches */}
                <div className="flex bg-zinc-900/60 p-0.5 rounded-lg border border-zinc-805 text-[11px] font-mono">
                  <button
                    onClick={() => {
                      setActiveTab("terminal");
                      setMatrixRainActive(false);
                    }}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === "terminal"
                        ? "bg-zinc-950 text-indigo-400 border border-zinc-850 shadow"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    terminal.sh
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("monitor");
                      setMatrixRainActive(false);
                    }}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === "monitor"
                        ? "bg-zinc-950 text-indigo-400 border border-zinc-850 shadow"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    system_telemetry
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("json");
                      setMatrixRainActive(false);
                    }}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeTab === "json"
                        ? "bg-zinc-950 text-indigo-400 border border-zinc-850 shadow"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    priyansh.json
                  </button>
                </div>

                {/* Host label */}
                <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono text-zinc-600">
                  <Activity className="h-3 w-3 animate-pulse text-indigo-500" />
                  <span>3000:PORT</span>
                </div>
              </div>

              {/* Terminal Viewbox Render */}
              <div className="flex-1 p-4 font-mono text-xs relative overflow-y-auto min-h-[260px] max-h-[300px]">
                
                {/* Canvas Overlay for Matrix Digital Rain Effect */}
                {matrixRainActive && activeTab === "terminal" && (
                  <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-b-2xl">
                    <canvas ref={canvasRef} className="w-full h-full block opacity-60" />
                  </div>
                )}

                {/* TAB CONTENT: terminal.sh */}
                {activeTab === "terminal" && (
                  <div className="space-y-1.5 relative z-20">
                    {/* Rendered terminal log streams */}
                    {terminalLines.map((line, idx) => (
                      <div key={idx} className="whitespace-pre-wrap leading-relaxed text-zinc-300">
                        {line.startsWith("guest@priyansh.dev:") ? (
                          <span className="text-zinc-500">{line}</span>
                        ) : line.includes("🏆") || line.includes("🥇") ? (
                          <span className="text-white hover:text-indigo-200 transition-colors">{line}</span>
                        ) : line.includes("■") ? (
                          <span className="text-indigo-400">{line}</span>
                        ) : line.startsWith("sys_init:") || line.startsWith("connectivity:") || line.startsWith("status:") ? (
                          <span className="text-indigo-500/80">{line}</span>
                        ) : (
                          <span className="text-zinc-400">{line}</span>
                        )}
                      </div>
                    ))}
                    
                    <div ref={terminalEndRef} />
                  </div>
                )}

                {/* TAB CONTENT: system_telemetry */}
                {activeTab === "monitor" && (
                  <div className="space-y-4 text-zinc-400 relative z-20 select-none">
                    <div className="grid grid-cols-2 gap-4">
                      {/* CPU Panel */}
                      <div className="bg-zinc-900/40 p-3 rounded-lg border border-zinc-900 hover:border-zinc-800 transition-all">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1 flex items-center justify-between">
                          <span>SYSTEM CPU COST</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
                        </div>
                        <div className="text-xl font-bold font-mono text-white select-all">{cpuUsage}%</div>
                        <div className="w-full bg-zinc-950 h-1 rounded mt-2.5 overflow-hidden">
                          <div
                            className="bg-indigo-500 h-full transition-all duration-1000"
                            style={{ width: `${cpuUsage}%` }}
                          />
                        </div>
                      </div>

                      {/* DB Latency Panel */}
                      <div className="bg-zinc-900/40 p-3 rounded-lg border border-zinc-900 hover:border-zinc-800 transition-all">
                        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1">MDB LATENCY TIME</div>
                        <div className="text-xl font-bold font-mono text-emerald-400">{dbLatency}ms</div>
                        <div className="w-full bg-zinc-950 h-1 rounded mt-2.5 overflow-hidden">
                          <div
                            className="bg-emerald-400 h-full transition-all duration-1000"
                            style={{ width: `${(dbLatency / 60) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-900/20 p-3 rounded-lg border border-zinc-900 font-mono text-[11px] space-y-1.5 text-zinc-400">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">RUNTIME V8 MEMORY :</span>
                        <span className="text-white">{memoryUsage} MB / 1024 MB</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">EXPRESS PORT STATUS :</span>
                        <span className="text-teal-400">LISTENING on 0.0.0.0:3000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">PROXIED CLIENT CHANNELS :</span>
                        <span className="text-white">Active session tracker (Secured)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">DATABASE INTEGRITY :</span>
                        <span className="text-indigo-400">Verified schema indices standard</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT: priyansh.json */}
                {activeTab === "json" && (
                  <div className="text-zinc-400 font-mono leading-relaxed relative z-20">
                    <pre className="text-[10px] sm:text-xs">
{`{
  `}<span className="text-indigo-400">"name"</span>{`: `}<span className="text-teal-300">"Priyansh Garg"</span>{`,
  `}<span className="text-indigo-400">"focus"</span>{`: [
    `}<span className="text-teal-300">"Backend Architectures"</span>{`,
    `}<span className="text-teal-300">"REST Proxy Routing"</span>{`,
    `}<span className="text-teal-300">"Client States"</span>{`
  ],
  `}<span className="text-indigo-400">"hackathons"</span>{`: {
    `}<span className="text-indigo-400">"IITKGP"</span>{`: `}<span className="text-amber-300">"MetaCode National Finalist 2025"</span>{`,
    `}<span className="text-indigo-400">"Microsoft"</span>{`: `}<span className="text-emerald-300">"Green Bharat Solution Innovator"</span>{`
  },
  `}<span className="text-indigo-400">"motto"</span>{`: `}<span className="text-indigo-300">"Clean logic. Beautiful performance. Zero lag."</span>{`
}`}
                    </pre>
                  </div>
                )}
              </div>

              {/* Terminal Command Input Field & Action Buttons */}
              {activeTab === "terminal" && (
                <div className="border-t border-zinc-900 p-3 bg-zinc-950/80 flex flex-col space-y-3 relative z-20">
                  
                  {/* Clicking action buttons for extreme UX wow factor */}
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] text-zinc-600 font-mono self-center mr-1">QUICK CMDS:</span>
                    <button
                      onClick={() => executeCommand("whoami")}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-indigo-400 hover:text-indigo-300 rounded text-[10px] border border-zinc-800/80 transition-all font-mono cursor-pointer"
                    >
                      whoami
                    </button>
                    <button
                      onClick={() => executeCommand("skills")}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-indigo-400 hover:text-indigo-300 rounded text-[10px] border border-zinc-800/80 transition-all font-mono cursor-pointer"
                    >
                      skills
                    </button>
                    <button
                      onClick={() => executeCommand("hackathons")}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-indigo-400 hover:text-indigo-300 rounded text-[10px] border border-zinc-800/80 transition-all font-mono cursor-pointer"
                    >
                      hackathons
                    </button>
                    <button
                      onClick={() => executeCommand("matrix")}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-teal-400 hover:text-teal-300 rounded text-[10px] border border-zinc-800/80 transition-all font-mono cursor-pointer"
                    >
                      matrix.sh
                    </button>
                    <button
                      onClick={() => executeCommand("clear")}
                      className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-rose-400 hover:text-rose-300 rounded text-[10px] border border-zinc-800/80 transition-all font-mono cursor-pointer"
                    >
                      clear
                    </button>
                  </div>

                  {/* Manual Type Input bar */}
                  <div className="flex items-center space-x-2 bg-zinc-900/40 border border-zinc-900 rounded-lg px-2.5 py-1.5 focus-within:border-zinc-800 transition-all">
                    <span className="text-zinc-600 font-mono text-[11px] select-none">$</span>
                    <input
                      type="text"
                      value={commandInput}
                      onChange={(e) => setCommandInput(e.target.value)}
                      onKeyDown={handleKeyPress}
                      placeholder="Type custom command (e.g. 'skills')..."
                      className="bg-transparent text-zinc-100 font-mono text-[11px] focus:outline-none w-full placeholder-zinc-700"
                    />
                    <button
                      onClick={() => executeCommand(commandInput)}
                      className="text-zinc-500 hover:text-white px-1.5 text-xs font-semibold cursor-pointer font-mono"
                    >
                      Run
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

        </div>

        {/* Floating anchor to slide narrative content with subtle transition animation */}
        <div id="hero-interactive-scroll" className="mt-16 flex justify-center text-center animate-bounce">
          <button
            onClick={() => handleScrollToSection("#skills")}
            className="flex flex-col items-center text-zinc-600 hover:text-indigo-400 transition-colors space-y-1 text-xs font-mono cursor-pointer"
          >
            <span>Dive Into Stack Telemetry</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
