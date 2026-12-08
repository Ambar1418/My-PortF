"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Sparkles,
  RotateCcw,
  Cpu,
  Briefcase,
  Terminal,
  AlertTriangle,
} from "lucide-react";

type ChatMode = "creative" | "recruiter" | "technical";

const MODES: {
  id: ChatMode;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
}[] = [
  { id: "creative", label: "Neural Twin", icon: Sparkles },
  { id: "recruiter", label: "Recruiter", icon: Briefcase },
  { id: "technical", label: "Tech Deep-Dive", icon: Terminal },
];

const QUICK_PROMPTS = [
  "Explain CodePilot's architecture",
  "Show Ambar's RAG projects",
  "What n8n + Groq automations has he built?",
  "Why should we hire Ambar?",
];

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<ChatMode>("creative");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-ambar-chat", handleOpen);
    return () => window.removeEventListener("open-ambar-chat", handleOpen);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isBusy]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    sendMessage({ text: trimmed }, { body: { mode } });
    setInput("");
  };

  return (
    <>
      {/* Floating Neural Orb Trigger */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open Ambar AI Twin Chatbot"
            className="fixed bottom-24 right-5 md:bottom-8 md:right-8 z-[90] group flex items-center gap-3 cursor-pointer"
          >
            <span className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full glass border border-neon-cyan/30 text-xs font-mono font-bold text-neon-cyan shadow-[0_0_20px_rgba(0,243,255,0.2)] opacity-90 group-hover:opacity-100 transition-opacity">
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              Ask AMBAR.AI
            </span>
            <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#090b12] border border-neon-cyan/50 flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.35)] overflow-hidden">
              <div className="absolute inset-0 rounded-full border-t-2 border-neon-cyan animate-spin opacity-60" />
              <div className="absolute inset-1 rounded-full border-b-2 border-neon-purple animate-spin [animation-direction:reverse] [animation-duration:3s] opacity-60" />
              <Bot size={26} className="text-neon-cyan relative z-10" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Creative Dark-Theme Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 left-4 md:left-auto md:bottom-8 md:right-8 md:w-[430px] h-[560px] max-h-[75vh] z-[110] rounded-[28px] bg-[#080a10]/95 backdrop-blur-xl border border-white/15 shadow-[0_0_60px_rgba(0,243,255,0.2)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-gradient-to-r from-neon-cyan/10 via-neon-purple/10 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-black/60 border border-neon-cyan/40 flex items-center justify-center relative">
                  <Cpu size={20} className="text-neon-cyan" />
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#080a10]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-black tracking-wider text-white">
                      AMBAR.AI
                    </h3>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30">
                      GROQ // 120B
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-mono">
                    Interactive Neural Twin
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {messages.length > 0 && (
                  <button
                    onClick={() => setMessages([])}
                    title="Reset conversation"
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Persona / Mode Switcher */}
            <div className="px-4 py-2.5 border-b border-white/5 bg-black/40 flex items-center gap-1.5">
              {MODES.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
                      active
                        ? "bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40"
                        : "bg-white/5 text-gray-400 border-transparent hover:text-white"
                    }`}
                  >
                    <m.icon size={12} />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cyber-grid">
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-sm text-gray-300 leading-relaxed">
                    <span className="text-neon-cyan font-mono text-xs block mb-1.5">
                      // SYSTEM INITIALIZED
                    </span>
                    Hey! I&apos;m <strong className="text-white">Ambar&apos;s Neural Twin</strong>. Ask me anything about his AI agents, RAG pipelines, n8n + Groq automations, Site Guru internship, or why he&apos;d be a great fit for your team.
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500 px-1">
                      Suggested Queries
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_PROMPTS.map((prompt) => (
                        <button
                          key={prompt}
                          onClick={() => handleSend(prompt)}
                          className="text-left text-xs px-3 py-2 rounded-xl bg-white/5 hover:bg-neon-cyan/15 border border-white/10 hover:border-neon-cyan/40 text-gray-300 hover:text-white transition-all cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const isUser = message.role === "user";
                return (
                  <div
                    key={message.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        isUser
                          ? "bg-gradient-to-br from-neon-cyan/25 to-neon-purple/25 border border-neon-cyan/40 text-white rounded-br-sm"
                          : "bg-[#111420]/90 border border-white/10 text-gray-200 rounded-bl-sm"
                      }`}
                    >
                      {!isUser && (
                        <span className="text-[10px] font-mono text-neon-cyan block mb-1">
                          AMBAR.AI
                        </span>
                      )}
                      {message.parts.map((part, idx) => {
                        if (part.type === "text") {
                          return <span key={`${message.id}-${idx}`}>{part.text}</span>;
                        }
                        return null;
                      })}
                    </div>
                  </div>
                );
              })}

              {isBusy && (
                <div className="flex justify-start">
                  <div className="px-4 py-2.5 rounded-2xl bg-[#111420]/90 border border-neon-cyan/30 text-xs font-mono text-neon-cyan flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-neon-cyan animate-ping" />
                    Synthesizing response via Groq...
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-start gap-2.5">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5 text-red-400" />
                  <div>
                    <p className="font-bold text-red-200 mb-0.5">Connection Notice</p>
                    <p>
                      {error.message ||
                        "Make sure GROQ_API_KEY is added to your .env.local file and restart the server."}
                    </p>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-white/10 bg-black/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Ambar's AI, RAG, or experience..."
                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-neon-cyan/60 transition-colors"
              />
              <button
                type="submit"
                disabled={isBusy || !input.trim()}
                className="w-11 h-11 rounded-2xl bg-neon-cyan text-black flex items-center justify-center hover:bg-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0 cursor-pointer"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
