"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ChevronRight,
  Bot,
  Database,
  Workflow,
  Cpu,
  Terminal,
  Sparkles,
  TrendingUp,
  DollarSign,
  MessageSquareCode,
  FileSearch,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

type ProjectCategory =
  | "All"
  | "AI Agents & LLMs"
  | "RAG Systems"
  | "Automation"
  | "Full Stack & ML";

interface Project {
  id: string;
  title: string;
  desc: string;
  fullDesc: string;
  categories: Exclude<ProjectCategory, "All">[];
  tech: string[];
  link?: string;
  github: string;
  image?: string;
  blueprint?: {
    pipeline: string;
    tag: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    accentText: string;
  };
  color: string;
  border: string;
  shadow: string;
}

const projectsData: Project[] = [
  {
    id: "codepilot",
    image: "/img/codepilot.svg",
    title: "CodePilot – Autonomous AI Coding Agent",
    desc: "Natural-language task to verified Git diff using FAISS semantic retrieval and isolated Docker sandboxes.",
    fullDesc:
      "A production-oriented AI coding platform built with Python and FastAPI. CodePilot accepts a natural-language engineering task, generates an execution plan, retrieves semantically relevant codebase context via FAISS, produces targeted code changes, validates them inside an isolated Docker sandbox, and presents a verified diff for human-in-the-loop approval before committing to Git.",
    categories: ["AI Agents & LLMs", "RAG Systems"],
    tech: ["Python", "FastAPI", "FAISS", "Docker Sandbox", "AI Agents", "JWT"],
    github: "https://github.com/Ambar1418/CodePilot",
    blueprint: {
      pipeline: "Task -> Plan -> FAISS -> Sandbox -> Git Diff",
      tag: "AGENTIC CODING",
      icon: Terminal,
      accentText: "text-neon-cyan",
    },
    color: "from-cyan-500/15 via-blue-500/10 to-transparent hover:from-cyan-500/25 hover:to-blue-500/20",
    border: "border-cyan-500/30 hover:border-cyan-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(0,243,255,0.28)]",
  },
  {
    id: "startup-scope",
    image: "/img/startup-scope.svg",
    title: "Startup Scope – Swarm RAG Intelligence",
    desc: "5-layer strategic business intelligence engine with real-time market reconnaissance and swarm RAG.",
    fullDesc:
      "Built with Next.js and TypeScript, Startup Scope is a high-fidelity business intelligence engine delivering AI-powered market analysis, hyper-local business recommendations, and neural strategic planning. Powered by a 5-layer architecture for real-time market reconnaissance, swarm Retrieval-Augmented Generation (RAG), and self-healing intelligence synthesis.",
    categories: ["RAG Systems", "AI Agents & LLMs"],
    tech: ["Next.js", "TypeScript", "Swarm RAG", "LLM", "Google Auth"],
    link: "https://starter-scope-llm.vercel.app/",
    github: "https://github.com/Ambar1418/StarterScope_llm",
    blueprint: {
      pipeline: "Recon -> Swarm RAG -> 5-Layer Synthesis",
      tag: "SWARM RAG",
      icon: Sparkles,
      accentText: "text-neon-purple",
    },
    color: "from-purple-500/15 via-fuchsia-500/10 to-transparent hover:from-purple-500/25 hover:to-fuchsia-500/20",
    border: "border-purple-500/30 hover:border-purple-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(188,19,254,0.28)]",
  },
  {
    id: "rag-resume-analyzer",
    image: "/img/rag-resume.svg",
    title: "RAG Resume Analyzer",
    desc: "Upload PDF resumes and run semantic search & natural-language Q&A powered by FAISS and LLMs.",
    fullDesc:
      "An AI-powered resume analyzer built with Python, Streamlit, and FAISS. Implements a full Retrieval-Augmented Generation (RAG) pipeline with document chunking, vector embeddings, and semantic search so recruiters or candidates can interrogate PDF resumes through natural-language queries with grounded LLM responses.",
    categories: ["RAG Systems"],
    tech: ["Python", "RAG", "FAISS", "Gemini", "Streamlit"],
    link: "https://ragresumeanalyzer.streamlit.app/",
    github: "https://github.com/Ambar1418/RAG_Resume_Analyzer",
    blueprint: {
      pipeline: "PDF -> Chunk -> FAISS Vector -> LLM Q&A",
      tag: "RAG PIPELINE",
      icon: FileSearch,
      accentText: "text-emerald-400",
    },
    color: "from-emerald-500/15 via-teal-500/10 to-transparent hover:from-emerald-500/25 hover:to-teal-500/20",
    border: "border-emerald-500/30 hover:border-emerald-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(16,185,129,0.28)]",
  },
  {
    id: "ai-feedback-automation",
    image: "/img/feedback-automation.svg",
    title: "AI Feedback Automation (n8n + Groq)",
    desc: "Automated feedback pipeline analyzing sentiment with Groq AI, emailing replies & logging to Sheets.",
    fullDesc:
      "An end-to-end customer feedback automation workflow built with n8n Cloud and Groq AI. Automatically ingests customer feedback from a public web form, runs ultra-fast sentiment analysis via Groq, dispatches personalized email responses through the Gmail API, and logs structured analytics into Google Sheets.",
    categories: ["Automation", "AI Agents & LLMs"],
    tech: ["n8n", "Groq AI", "Gmail API", "Google Sheets", "Automation"],
    link: "https://ambar1418.github.io/AI-Feedback-Automation/",
    github: "https://github.com/Ambar1418/AI-Feedback-Automation",
    blueprint: {
      pipeline: "Form -> n8n -> Groq Sentiment -> Gmail + Sheets",
      tag: "N8N + GROQ",
      icon: Workflow,
      accentText: "text-amber-400",
    },
    color: "from-amber-500/15 via-orange-500/10 to-transparent hover:from-amber-500/25 hover:to-orange-500/20",
    border: "border-amber-500/30 hover:border-amber-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(245,158,11,0.28)]",
  },
  {
    id: "interview-bot",
    title: "AI Interview Preparation Bot",
    desc: "Agentic n8n + Groq AI hiring workflow generating role-specific questions & emailing candidates.",
    fullDesc:
      "An end-to-end agentic automation pipeline that generates role-specific interview questions via Groq AI, delivers them to candidates via Gmail, and logs every record in Google Sheets with zero manual steps. Orchestrated with n8n across 4 external APIs, processing 20+ candidate records per run and cutting interview-prep workflow time by 85%.",
    categories: ["Automation", "AI Agents & LLMs"],
    tech: ["n8n", "Groq AI", "Gmail API", "Google Sheets", "Automation"],
    link: "https://ambar1418.github.io/AI-Interview-Bot-Records/",
    github: "https://github.com/Ambar1418/AI-Interview-Bot-Records",
    image: "/img/interview-bot.png",
    color: "from-violet-500/15 to-pink-500/10 hover:from-violet-500/25 hover:to-pink-500/20",
    border: "border-violet-500/30 hover:border-violet-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(217,70,239,0.28)]",
  },
  {
    id: "ai-customer-support",
    image: "/img/support-ai.svg",
    title: "SupportAI – n8n & RAG Support UI",
    desc: "React + Vite AI customer support interface wired to n8n webhooks with RAG source citations.",
    fullDesc:
      "A responsive React and Vite frontend for an AI customer support automation system. Streams user questions to an n8n webhook backend and renders grounded AI answers alongside clickable RAG source references without client-side simulation.",
    categories: ["RAG Systems", "Automation"],
    tech: ["React", "Vite", "n8n Webhook", "RAG", "JavaScript"],
    github: "https://github.com/Ambar1418/AI-Customer-Support-",
    blueprint: {
      pipeline: "React UI -> n8n Webhook -> RAG Sources",
      tag: "SUPPORT RAG",
      icon: MessageSquareCode,
      accentText: "text-sky-400",
    },
    color: "from-sky-500/15 via-indigo-500/10 to-transparent hover:from-sky-500/25 hover:to-indigo-500/20",
    border: "border-sky-500/30 hover:border-sky-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(56,189,248,0.28)]",
  },
  {
    id: "credex-ai-spend-audit",
    image: "/img/credex-audit.svg",
    title: "Credex AI Spend Audit",
    desc: "SaaS optimization dashboard auditing AI subscriptions, seat waste, and API cost savings.",
    fullDesc:
      "\"Mint for your startup's AI tool stack.\" Built with Next.js 15, TypeScript, and Supabase, Credex analyzes AI tool subscriptions, detects overlapping capabilities and seat inefficiencies, and generates actionable cost-saving audit reports and API migration insights in under 60 seconds.",
    categories: ["AI Agents & LLMs", "Full Stack & ML"],
    tech: ["Next.js 15", "TypeScript", "Supabase", "AI Audit", "SaaS"],
    link: "https://credex-ai-spend-audit.onrender.com",
    github: "https://github.com/Ambar1418/Credex-AI-spend-audit",
    blueprint: {
      pipeline: "Stack Scan -> Overlap Detect -> Audit Report",
      tag: "AI FINOPS",
      icon: DollarSign,
      accentText: "text-lime-400",
    },
    color: "from-lime-500/15 via-emerald-500/10 to-transparent hover:from-lime-500/25 hover:to-emerald-500/20",
    border: "border-lime-500/30 hover:border-lime-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(132,204,22,0.25)]",
  },
  {
    id: "ai-trading-research",
    image: "/img/trading-assistant.svg",
    title: "AI Trading Research Assistant",
    desc: "AI-native quantitative research prototype turning vague market questions into testable evidence.",
    fullDesc:
      "An AI-native trading research platform prototype built in TypeScript that guides users from vague market hypotheses (e.g., \"Does buying NIFTY after a sharp fall work?\") through a structured Ask -> Clarify -> Define -> Test -> Learn quantitative evidence workflow.",
    categories: ["AI Agents & LLMs"],
    tech: ["TypeScript", "NLP Parsing", "Quant Research", "AI Workflow"],
    github: "https://github.com/Ambar1418/AI-Trading-Research-Assistant",
    blueprint: {
      pipeline: "Ask -> Clarify -> Define -> Test -> Learn",
      tag: "QUANT AI",
      icon: TrendingUp,
      accentText: "text-rose-400",
    },
    color: "from-rose-500/15 via-red-500/10 to-transparent hover:from-rose-500/25 hover:to-red-500/20",
    border: "border-rose-500/30 hover:border-rose-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(244,63,94,0.25)]",
  },
  {
    id: "sistec-bot",
    title: "SISTec Bot (ChromaDB RAG)",
    desc: "AI-powered college assistant answering academic & campus queries via ChromaDB + RAG.",
    fullDesc:
      "An intelligent chatbot built with Python, Streamlit, ChromaDB, and RAG to provide instant, accurate answers about SISTec college notices, academics, and campus resources with grounded retrieval.",
    categories: ["RAG Systems", "AI Agents & LLMs"],
    tech: ["Python", "Streamlit", "ChromaDB", "RAG", "LLM"],
    link: "https://sistecbot.streamlit.app/",
    github: "https://github.com/Ambar1418/SISTec_BOT",
    image: "/img/sistecbot.png",
    color: "from-green-500/15 to-emerald-500/10 hover:from-green-500/25 hover:to-emerald-500/20",
    border: "border-green-500/30 hover:border-green-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(16,185,129,0.28)]",
  },
  {
    id: "sistec-rag-demo",
    title: "SISTec RAG Demo",
    desc: "Advanced RAG-based AI document assistant for grounded institutional Q&A.",
    fullDesc:
      "An advanced conversational AI assistant utilizing Retrieval-Augmented Generation (RAG) to provide grounded, accurate answers from specialized college documents.",
    categories: ["RAG Systems"],
    tech: ["Python", "Streamlit", "RAG", "LLM"],
    link: "https://ambar1418-sistec-rag-demo-app-dqopcn.streamlit.app/",
    github: "https://github.com/Ambar1418/SISTec_RAG_DEMO",
    image: "/img/sistec-rag.png",
    color: "from-blue-500/15 to-indigo-500/10 hover:from-blue-500/25 hover:to-indigo-500/20",
    border: "border-blue-500/30 hover:border-blue-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(99,102,241,0.28)]",
  },
  {
    id: "vk-bot",
    title: "VK Bot – AI Cricket Chatbot",
    desc: "Smart, interactive cricket chatbot with match insights and conversational responses.",
    fullDesc:
      "An AI-powered chatbot designed for cricket enthusiasts. It provides real-time match insights, player statistics, and engages in conversational queries using modern NLP techniques.",
    categories: ["AI Agents & LLMs"],
    tech: ["AI", "Chatbot", "NLP", "JavaScript"],
    link: "https://crickect-bot-newone-site.onrender.com/",
    github: "https://github.com/Ambar1418/Crickect-Bot",
    image: "/img/vkbot.jpg",
    color: "from-blue-500/15 to-cyan-500/10 hover:from-blue-500/25 hover:to-cyan-500/20",
    border: "border-cyan-500/30 hover:border-cyan-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(6,182,212,0.28)]",
  },
  {
    id: "hair-detector",
    title: "Hair & Scalp Disease Prediction",
    desc: "Custom Attention CNN detecting 10 scalp diseases with 95%+ accuracy & PDF reports.",
    fullDesc:
      "Trained a custom CNN with Self-Attention and Multi-Head Attention layers on 12,000+ images across 10 disease classes, achieving 95%+ test accuracy with sub-2-second inference. Built as a full-stack Django diagnostic web app with a REST prediction API and automated PDF medical report generation.",
    categories: ["Full Stack & ML"],
    tech: ["Python", "TensorFlow", "Keras", "Django", "ResNet50"],
    link: "https://hair-scalp-disease-detector.onrender.com/",
    github: "https://github.com/Ambar1418",
    image: "/img/hair.png",
    color: "from-purple-500/15 to-pink-500/10 hover:from-purple-500/25 hover:to-pink-500/20",
    border: "border-purple-500/30 hover:border-purple-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(168,85,247,0.28)]",
  },
  {
    id: "lead-distribution",
    title: "Mini Lead Distribution System",
    desc: "Automated full-stack lead routing engine built with FastAPI, React, and MySQL.",
    fullDesc:
      "A full stack lead management system built with FastAPI and React.js, featuring automated lead assignment, RESTful CRUD endpoints, and MySQL database integration with sub-second query response times.",
    categories: ["Automation", "Full Stack & ML"],
    tech: ["Python", "FastAPI", "React.js", "MySQL", "REST APIs"],
    link: "https://mini-lead-distribution-system-0gtw.onrender.com",
    github: "https://github.com/Ambar1418/Mini-Lead-Distribution-System",
    image: "/img/lead-distribution.png",
    color: "from-teal-500/15 to-blue-500/10 hover:from-teal-500/25 hover:to-blue-500/20",
    border: "border-teal-500/30 hover:border-teal-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(20,184,166,0.28)]",
  },
  {
    id: "expense-iq",
    title: "ExpenseIQ",
    desc: "Full-stack MERN personal finance and expense analytics platform.",
    fullDesc:
      "ExpenseIQ is a modern, responsive MERN-stack application that helps users effortlessly track their income, expenses, and overall budget with intuitive analytics and secure authentication.",
    categories: ["Full Stack & ML"],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://expenseiq-vite-3r2y.onrender.com/",
    github: "https://github.com/Ambar1418/ExpenseIQ",
    image: "/img/expenseiq.png",
    color: "from-yellow-500/15 to-amber-500/10 hover:from-yellow-500/25 hover:to-amber-500/20",
    border: "border-yellow-500/30 hover:border-yellow-400/70",
    shadow: "hover:shadow-[0_0_35px_rgba(245,158,11,0.28)]",
  },
];

const CATEGORIES: { label: ProjectCategory; icon: React.ComponentType<{ size?: number }> }[] = [
  { label: "All", icon: Sparkles },
  { label: "AI Agents & LLMs", icon: Bot },
  { label: "RAG Systems", icon: Database },
  { label: "Automation", icon: Workflow },
  { label: "Full Stack & ML", icon: Cpu },
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.categories.includes(activeCategory));

  const selectedProject = projectsData.find((p) => p.id === selectedId);

  return (
    <section id="projects" className="py-12 w-full">
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white flex items-center gap-4 mb-4">
            <span className="w-2 h-10 bg-neon-cyan rounded-full block shadow-[0_0_15px_rgba(0,243,255,0.5)]"></span>
            AI, RAG &amp; Automation Lab
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Production AI agents, RAG pipelines, n8n + Groq automations, and full-stack systems synced from{" "}
            <a
              href="https://github.com/Ambar1418"
              target="_blank"
              rel="noreferrer"
              className="text-neon-cyan hover:underline font-mono text-base"
            >
              github.com/Ambar1418
            </a>
            .
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.label;
            const count =
              cat.label === "All"
                ? projectsData.length
                : projectsData.filter((p) =>
                    p.categories.includes(cat.label as Exclude<ProjectCategory, "All">)
                  ).length;

            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 transition-all border cursor-pointer ${
                  isActive
                    ? "bg-neon-cyan/15 text-neon-cyan border-neon-cyan/50 shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                    : "bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10"
                }`}
              >
                <cat.icon size={14} />
                <span>{cat.label}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-black/40 text-gray-300">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              key={project.id}
              onClick={() => setSelectedId(project.id)}
              className={`rounded-[28px] cursor-pointer bg-gradient-to-br ${project.color} border ${project.border} backdrop-blur-md relative overflow-hidden group transition-all duration-500 ${project.shadow} flex flex-col min-h-[320px]`}
            >
              {/* Visual Header: Screenshot or Creative Neural Blueprint */}
              {project.image ? (
                <div className="w-full h-40 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-transparent z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ) : (
                project.blueprint && (
                  <div className="w-full h-40 overflow-hidden relative bg-[#07090f] bg-cyber-grid border-b border-white/10 p-5 flex flex-col justify-between">
                    <div className="absolute inset-x-0 h-12 bg-gradient-to-b from-neon-cyan/10 to-transparent animate-scanline pointer-events-none" />
                    <div className="flex items-center justify-between relative z-10">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest bg-white/5 border border-white/10 text-gray-300">
                        {project.blueprint.tag}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <project.blueprint.icon
                          size={18}
                          className={project.blueprint.accentText}
                        />
                      </div>
                    </div>
                    <div className="relative z-10 font-mono text-[11px] text-gray-300 bg-black/50 border border-white/10 rounded-xl px-3 py-2 truncate">
                      <span className="text-neon-cyan mr-1.5">&gt;</span>
                      {project.blueprint.pipeline}
                    </div>
                  </div>
                )
              )}

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-bold text-white mb-2.5 group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed mb-5 flex-1">
                  {project.desc}
                </p>

                <div className="flex items-center justify-between mt-auto gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold rounded-md bg-white/5 text-gray-300 border border-white/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-neon-cyan group-hover:text-black transition-all shrink-0 text-white">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-lg p-4 md:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] bg-[#090a0f] rounded-[32px] border border-white/15 shadow-[0_0_60px_rgba(0,243,255,0.15)] overflow-hidden flex flex-col relative"
            >
              {/* Header */}
              <div className="p-6 md:p-8 flex justify-between items-start border-b border-white/10 bg-gradient-to-b from-white/5 to-transparent relative z-10">
                <div>
                  <span className="text-xs uppercase tracking-widest font-mono font-bold text-neon-cyan mb-2 block">
                    {selectedProject.categories.join(" • ")}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white">
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedId(null)}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors shrink-0 cursor-pointer"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 flex-1 overflow-y-auto">
                {selectedProject.blueprint && (
                  <div className="mb-6 p-4 rounded-2xl bg-black/60 border border-neon-cyan/20 font-mono text-xs md:text-sm text-neon-cyan">
                    <span className="text-gray-500 mr-2">ARCHITECTURE //</span>
                    {selectedProject.blueprint.pipeline}
                  </div>
                )}

                <div className="flex flex-wrap gap-2.5 mb-6">
                  {selectedProject.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-white/5 text-gray-200 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-8">
                  {selectedProject.fullDesc}
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-4 rounded-2xl bg-neon-cyan text-black font-bold text-sm md:text-base flex items-center justify-center gap-3 hover:bg-white transition-colors"
                    >
                      <ExternalLink size={20} /> View Live Project
                    </a>
                  )}
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-4 rounded-2xl glass border-white/15 text-white font-bold text-sm md:text-base flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
                  >
                    <FaGithub size={20} /> View Source on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
