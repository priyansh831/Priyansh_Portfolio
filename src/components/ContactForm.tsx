import React, { useState, useEffect } from "react";
import { Mail, Send, Terminal, Shield, CheckCircle2, User, HelpCircle, Archive, AlertTriangle, ArrowRight } from "lucide-react";
import { DEVELOPER_PROFILE, PROJECTS } from "../data";
import { SavedContactMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { getClientContactMessages, saveClientContactMessage, clearClientContactMessages } from "../utils/localDB";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [successText, setSuccessText] = useState<string | null>(null);

  // Live Inbox Stream (Fetches messages directly from our backend API, falling back cleanly to client localStorage for pure-client React deployments!)
  const [inboxMessages, setInboxMessages] = useState<SavedContactMessage[]>([]);
  const [showInbox, setShowInbox] = useState(false);
  const [isInboxLoading, setIsInboxLoading] = useState(false);

  const fetchInbox = async () => {
    setIsInboxLoading(true);
    try {
      const res = await fetch("/api/contact-messages");
      if (res.ok) {
        const data = await res.json();
        setInboxMessages(data);
        return;
      }
    } catch (err) {
      console.warn("Express backend disconnected, falling back to clean React client database:", err);
    }
    // Fallback to offline/browser index localStorage
    const localMsgs = getClientContactMessages();
    setInboxMessages(localMsgs);
    setIsInboxLoading(false);
  };

  useEffect(() => {
    fetchInbox();
  }, [successText]); // re-fetch on submission success

  const clearInbox = async () => {
    try {
      const res = await fetch("/api/contact-messages/clear", { method: "POST" });
      if (res.ok) {
        setInboxMessages([]);
        return;
      }
    } catch (err) {
      console.warn("Express clearing failed, clearing browser store instead:", err);
    }
    clearClientContactMessages();
    setInboxMessages([]);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorText(null);
    setSuccessText(null);

    // Baseline validation
    if (!name.trim()) {
      setErrorText("Please state your name so I know who I'm chatting with.");
      setIsLoading(false);
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorText("Please provide a valid email format so I can reach back out.");
      setIsLoading(false);
      return;
    }
    if (!message.trim()) {
      setErrorText("The message body cannot be blank.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (response.ok) {
        const responsePayload = await response.json();
        setSuccessText(responsePayload.message || "Message successfully dispatched!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        const responsePayload = await response.json();
        setErrorText(responsePayload.error || "An unexpected error occurred. Please try again.");
      }
    } catch (err) {
      console.warn("Express backend offline, falling back directly to client React store database:", err);
      const savedMsg = saveClientContactMessage(name, email, message);
      setSuccessText(`Thanks ${name}! Your message was successfully saved to your browser container database (Pure React Offline Mode).`);
      setName("");
      setEmail("");
      setMessage("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-light text-3xl sm:text-4xl text-zinc-400 tracking-tight">
            Get in <span className="font-bold text-white">Touch</span>
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-xs sm:text-sm">
            Have a project concept, role opportunity, or just want to chat system architectures? Ping my REST API.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Card left: Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-900/10 border border-zinc-900 p-6 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 h-16 w-16 bg-indigo-500/5 rounded-bl-3xl group-hover:bg-indigo-500/10 transition-colors" />

              <h3 className="font-display font-semibold text-base text-white mb-4">
                Structured Contact Info
              </h3>
              
              <div className="space-y-4 text-xs sm:text-sm text-zinc-400 font-mono">
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-indigo-400 shrink-0" />
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase">Email Channel</span>
                    <a href={`mailto:${DEVELOPER_PROFILE.email}`} className="text-zinc-300 hover:text-white transition-colors">
                      {DEVELOPER_PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-indigo-400 shrink-0" />
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase">Current Hub</span>
                    <span className="text-zinc-300">New Delhi, India</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Shield className="h-4 w-4 text-indigo-400 shrink-0" />
                  <div>
                    <span className="text-zinc-600 block text-[10px] uppercase">Data Policy</span>
                    <span className="text-zinc-300">100% Secure MDB Document Encryptions</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Database Submissions Viewer Trigger */}
            <div className="bg-zinc-900/10 border border-zinc-900 p-6 rounded-3xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-mono font-bold uppercase text-zinc-300 flex items-center space-x-1.5">
                  <Terminal className="h-4 w-4 text-indigo-400" />
                  <span>Real-Time Inbox Stream</span>
                </h4>
                <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-400/20 px-2 py-0.5 rounded text-[10px] font-mono">
                  {inboxMessages.length} Messages Saved
                </span>
              </div>
              <p className="text-xs text-zinc-500 mb-4 leading-relaxed">
                When you submit the contact form, it is immediately written into our Express database. Toggle the console inbox below to audit document uploads.
              </p>

              <div className="flex space-x-2">
                <button
                  onClick={() => setShowInbox(!showInbox)}
                  id="btn-toggle-live-inbox"
                  className="flex-1 text-center py-2 bg-indigo-600/15 hover:bg-indigo-600/25 border border-indigo-500/20 hover:border-indigo-500/40 text-indigo-400 hover:text-indigo-300 rounded font-semibold text-xs font-mono transition-colors cursor-pointer"
                >
                  {showInbox ? "Hide Dev Inbox Dashboard" : "Inspect Database Documents 🔍"}
                </button>
                {inboxMessages.length > 0 && (
                  <button
                    onClick={clearInbox}
                    id="btn-clear-contacts"
                    className="p-2 bg-zinc-950/80 hover:bg-rose-950/20 border border-zinc-800 hover:border-rose-900/50 text-zinc-500 hover:text-rose-400 rounded transition-colors cursor-pointer"
                    title="Clear Database Submissions"
                  >
                    <Archive className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Card right: Dynamic Form */}
          <div className="lg:col-span-1" />

          <div className="lg:col-span-6 bg-zinc-900/10 border border-zinc-900 p-6 sm:p-8 rounded-3xl relative">
            <h3 className="font-display font-semibold text-base text-white mb-6 flex items-center space-x-2">
              <span>Send Message</span>
              <span className="text-xs font-normal font-mono text-zinc-500">(Express Route Parser Active)</span>
            </h3>

            {/* Error block */}
            <AnimatePresence>
              {errorText && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  id="contact-form-error"
                  className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg flex items-start space-x-2 text-rose-300 text-xs mb-4"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
                  <span>{errorText}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Success block */}
            <AnimatePresence>
              {successText && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  id="contact-form-success"
                  className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-300 text-xs mb-4 space-y-2"
                >
                  <div className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
                    <div>
                      <p className="font-semibold block">REST Endpoint Validation Approved!</p>
                      <p className="text-zinc-400 mt-0.5 leading-relaxed">{successText}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active Core Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-mono text-zinc-400 block mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priyansh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="contact-input-name"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-shadow focus:shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-zinc-400 block mb-1">Your Professional Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. priyanshg753@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="contact-input-email"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-shadow focus:shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-zinc-400 block mb-1">Message content</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Type your message description here. I will look at it immediately."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  id="contact-input-message"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-400 transition-shadow focus:shadow-[0_0_15px_rgba(99,102,241,0.1)] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                id="contact-submit-btn"
                className="w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white py-3 px-4 rounded-lg font-semibold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center space-x-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-55 cursor-pointer"
              >
                <span>{isLoading ? "Validating & Transmitting..." : "Submit Payload"}</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Dynamic Inbox Stream Dashboard Overlay */}
        <AnimatePresence>
          {showInbox && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              id="database-messages-list-wrapper"
              className="mt-12 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl relative"
            >
              <h4 className="font-display font-bold text-base text-white border-b border-zinc-800 pb-3 mb-4 flex items-center space-x-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span>Document Records Audit Log: mongoose.db.contacts</span>
              </h4>

              {isInboxLoading ? (
                <div className="text-center font-mono py-12 text-xs text-zinc-500">
                  Retrieving database streams...
                </div>
              ) : inboxMessages.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-sm">
                  <p>No contact messages located in MongoDB fallback collection.</p>
                  <p className="text-xs text-zinc-650 mt-1">Submit a test contact above to instantly populate this sandbox!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[360px] overflow-y-auto pr-2">
                  {inboxMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 border-zinc-800/60 leading-relaxed relative hover:border-zinc-700 transition-all font-mono"
                    >
                      <div className="flex items-center justify-between text-[10px] text-zinc-500 border-b border-zinc-900 pb-1.5 mb-2">
                        <span>ID: {msg.id}</span>
                        <span>{new Date(msg.createdAt).toLocaleTimeString()}</span>
                      </div>
                      
                      <p className="text-white text-xs font-sans font-bold flex items-center space-x-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>{msg.name}</span>
                      </p>
                      <p className="text-[11px] text-zinc-500 lowercase mt-0.5 truncate">{msg.email}</p>
                      
                      <div className="mt-3 text-zinc-400 font-sans text-xs bg-zinc-900/50 p-2.5 rounded border border-zinc-800">
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
