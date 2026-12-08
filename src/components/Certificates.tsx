"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, X, ShieldCheck, FileText } from "lucide-react";

const DRIVE_LINK =
  "https://drive.google.com/drive/folders/1NddHEng_cxw48nm5P34srgmiI7khLNij";

type CertFilter = "All" | "AI & RAG" | "Hackathons" | "Cloud & Dev";

interface Certificate {
  title: string;
  subtitle: string;
  issuer: string;
  file: string;
  isPdf?: boolean;
  type: string;
  category: Exclude<CertFilter, "All">;
  accent: string;
  border: string;
  glow: string;
}

const certificates: Certificate[] = [
  {
    title: "Claude Code in Action",
    subtitle: "AI-Assisted Software Development",
    issuer: "Anthropic",
    file: "/Certificates/Claude _Code in Action Certificate.jpg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-indigo-500 to-purple-500",
    border: "border-indigo-500/35 hover:border-indigo-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(99,102,241,0.28)]",
  },
  {
    title: "Claude 101",
    subtitle: "Foundations of Working with Claude",
    issuer: "Anthropic",
    file: "/Certificates/clude_101._certificatepdf.jpg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-purple-500 to-fuchsia-500",
    border: "border-purple-500/35 hover:border-purple-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.28)]",
  },
  {
    title: "RAG AI Workshop & Competition",
    subtitle: "Retrieval-Augmented Generation Workshop",
    issuer: "SISTec Gandhi Nagar • May 2026",
    file: "/Certificates/RAG_WorkShop.jpg",
    type: "Workshop",
    category: "AI & RAG",
    accent: "from-emerald-500 to-teal-500",
    border: "border-emerald-500/35 hover:border-emerald-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.28)]",
  },
  {
    title: "Generative AI Certification",
    subtitle: "Generative AI Foundations & Applications",
    issuer: "Verified Credential",
    file: "/Certificates/GenAI.jpeg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-cyan-500 to-blue-500",
    border: "border-cyan-500/35 hover:border-cyan-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(0,243,255,0.28)]",
  },
  {
    title: "Samadhan 2.0 – AI in Education",
    subtitle: "National Level Hackathon – AI in Education",
    issuer: "SISTec, Bhopal • Sep 2025",
    file: "/Certificates/Samadhan_2.0.jpeg?v=2",
    type: "Hackathon",
    category: "Hackathons",
    accent: "from-blue-500 to-cyan-500",
    border: "border-cyan-500/35 hover:border-cyan-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.28)]",
  },
  {
    title: "Samadhan 1.0 – AI Hackathon",
    subtitle: "National Level AI Innovation Hackathon",
    issuer: "SISTec, Bhopal • Nov 2024",
    file: "/Certificates/Samadhan_1.0.jpeg",
    type: "Hackathon",
    category: "Hackathons",
    accent: "from-purple-500 to-pink-500",
    border: "border-purple-500/35 hover:border-purple-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.28)]",
  },
  {
    title: "IDE Bootcamp – Edition 3",
    subtitle: "Innovation, Design & Entrepreneurship Bootcamp",
    issuer: "AICTE & Wadhwani Foundation • Apr 2026",
    file: "/Certificates/ide_bootcamp.png",
    type: "Bootcamp",
    category: "Hackathons",
    accent: "from-orange-500 to-red-500",
    border: "border-orange-500/35 hover:border-orange-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.28)]",
  },
  {
    title: "Sagar Manthan Hackathon",
    subtitle: "Innovation & Problem Solving Challenge",
    issuer: "SISTec, Bhopal",
    file: "/Certificates/sagar_manthan.jpeg",
    type: "Hackathon",
    category: "Hackathons",
    accent: "from-pink-500 to-rose-500",
    border: "border-pink-500/35 hover:border-pink-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.28)]",
  },
  {
    title: "Microsoft Applied Skills / Badge",
    subtitle: "Verified Microsoft Technical Credential",
    issuer: "Microsoft",
    file: "/Certificates/Microsoft_badge.png",
    type: "Badge",
    category: "Cloud & Dev",
    accent: "from-sky-500 to-indigo-500",
    border: "border-sky-500/35 hover:border-sky-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(14,165,233,0.28)]",
  },
  {
    title: "AWS Cloud Training",
    subtitle: "Cloud Architecture & AWS Fundamentals",
    issuer: "Amazon Web Services",
    file: "/Certificates/AWS_Training.jpg",
    type: "Certificate",
    category: "Cloud & Dev",
    accent: "from-amber-500 to-orange-500",
    border: "border-amber-500/35 hover:border-amber-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.28)]",
  },
  {
    title: "Full Stack Internship Certificate",
    subtitle: "Site Guru Pvt. Ltd. Full Stack Engineering",
    issuer: "Site Guru Pvt. Ltd.",
    file: "/Certificates/SG26FSI27415_Ambar_Gupta.jpg",
    type: "Internship",
    category: "Cloud & Dev",
    accent: "from-teal-500 to-emerald-500",
    border: "border-teal-500/35 hover:border-teal-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(20,184,166,0.28)]",
  },
  {
    title: "IT Networking Certificate",
    subtitle: "Networking & Infrastructure Essentials",
    issuer: "Cisco / Networking",
    file: "/Certificates/Ambar Gupta IT Networking  Certificate.png",
    type: "Certificate",
    category: "Cloud & Dev",
    accent: "from-blue-500 to-indigo-500",
    border: "border-blue-500/35 hover:border-blue-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.28)]",
  },
  {
    title: "Introduction to Modern AI",
    subtitle: "Modern AI Concepts & Applications",
    issuer: "Cisco Networking Academy",
    file: "/Certificates/AI_Certificate.jpg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-sky-500 to-blue-500",
    border: "border-sky-500/35 hover:border-sky-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(14,165,233,0.28)]",
  },
  {
    title: "Apply AI: Analyze Customer Reviews",
    subtitle: "Applied AI for Business Use Cases",
    issuer: "Cisco Networking Academy",
    file: "/Certificates/Apply Analyze AI.jpg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-rose-500 to-red-500",
    border: "border-rose-500/35 hover:border-rose-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.28)]",
  },
  {
    title: "Data Science Certification",
    subtitle: "Data Science & Analytics Fundamentals",
    issuer: "Verified Certification",
    file: "/Certificates/Data_Science_cer.jpg",
    type: "Certificate",
    category: "AI & RAG",
    accent: "from-yellow-500 to-amber-500",
    border: "border-yellow-500/35 hover:border-yellow-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(234,179,8,0.28)]",
  },
  {
    title: "Python Essentials 1 & 2",
    subtitle: "Core & Intermediate Python Programming",
    issuer: "Cisco Networking Academy",
    file: "/Certificates/Python_Essentials_1_certificate.jpg",
    type: "Certificate",
    category: "Cloud & Dev",
    accent: "from-green-500 to-lime-500",
    border: "border-green-500/35 hover:border-green-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(132,204,22,0.28)]",
  },
  {
    title: "Git & Version Control",
    subtitle: "Collaborative Software Engineering with Git",
    issuer: "Coursera",
    file: "/Certificates/coursera_git.jpg",
    type: "Certificate",
    category: "Cloud & Dev",
    accent: "from-violet-500 to-purple-500",
    border: "border-violet-500/35 hover:border-violet-400/70",
    glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.28)]",
  },
];

const FILTERS: CertFilter[] = ["All", "AI & RAG", "Hackathons", "Cloud & Dev"];

export default function Certificates() {
  const [filter, setFilter] = useState<CertFilter>("All");
  const [selected, setSelected] = useState<Certificate | null>(null);

  const visibleCerts =
    filter === "All"
      ? certificates
      : certificates.filter((c) => c.category === filter);

  return (
    <section id="certificates" className="py-12 relative w-full">
      {/* Section Header */}
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white flex items-center gap-4 mb-4">
            <span className="w-2 h-10 bg-neon-cyan rounded-full block shadow-[0_0_15px_rgba(0,243,255,0.5)]" />
            Certificates &amp; Achievements
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Verified credentials from Anthropic, Microsoft, AWS, Cisco, and hackathons. Click any card to inspect.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all border cursor-pointer ${
                  active
                    ? "bg-neon-cyan/15 text-neon-cyan border-neon-cyan/50 shadow-[0_0_18px_rgba(0,243,255,0.2)]"
                    : "bg-white/5 text-gray-400 border-white/10 hover:text-white hover:bg-white/10"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Credential Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              key={cert.title}
              onClick={() => setSelected(cert)}
              className={`rounded-3xl overflow-hidden border ${cert.border} backdrop-blur-md bg-white/[0.03] transition-all duration-300 ${cert.glow} group cursor-pointer flex flex-col`}
            >
              {cert.isPdf ? (
                <div className="w-full h-44 bg-[#070910] bg-cyber-grid relative p-5 flex flex-col justify-between border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-white/5 border border-white/10 text-neon-cyan">
                      VERIFIED PDF
                    </span>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cert.accent} p-[1px]`}>
                      <div className="w-full h-full rounded-[11px] bg-[#070910] flex items-center justify-center">
                        <FileText size={18} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-gray-400 mb-1">
                      {cert.issuer}
                    </div>
                    <div className="text-sm font-bold text-white/90 group-hover:text-neon-cyan transition-colors truncate">
                      Click to view full PDF credential &rarr;
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full h-44 overflow-hidden relative bg-[#070910] flex items-center justify-center">
                  <img
                    src={encodeURI(cert.file)}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-block text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-gradient-to-r ${cert.accent} text-black`}
                  >
                    {cert.type}
                  </span>
                  <ShieldCheck size={16} className="text-neon-cyan/70" />
                </div>

                <h3 className="text-white font-bold text-base leading-snug mb-1 group-hover:text-neon-cyan transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed mb-3 flex-1">
                  {cert.subtitle}
                </p>
                <p className="text-gray-500 text-[11px] font-mono">
                  {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* View All Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mt-12"
      >
        <a
          href={DRIVE_LINK}
          target="_blank"
          rel="noreferrer"
          className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full border border-neon-cyan/40 text-neon-cyan font-bold text-base overflow-hidden hover:border-neon-cyan transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,243,255,0.3)]"
        >
          <div className="absolute inset-0 bg-neon-cyan/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 rounded-full" />
          <Award size={20} className="relative z-10" />
          <span className="relative z-10">View All Certificates on Drive</span>
          <ExternalLink
            size={16}
            className="relative z-10 group-hover:translate-x-1 transition-transform"
          />
        </a>
      </motion.div>

      {/* Preview Modal (Image or Embedded PDF) */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-lg p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#090b12] rounded-[28px] border border-white/15 overflow-hidden shadow-[0_0_60px_rgba(0,243,255,0.2)] flex flex-col max-h-[90vh]"
            >
              <div className="p-4 flex items-center justify-between border-b border-white/10 shrink-0">
                <span className="text-xs font-mono uppercase tracking-widest text-neon-cyan">
                  {selected.category} // {selected.type}
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-black/60 flex items-center justify-center">
                {selected.isPdf ? (
                  <iframe
                    src={encodeURI(selected.file)}
                    title={selected.title}
                    className="w-full h-[60vh] border-0"
                  />
                ) : (
                  <img
                    src={encodeURI(selected.file)}
                    alt={selected.title}
                    className="w-full max-h-[60vh] object-contain"
                  />
                )}
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 shrink-0">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {selected.subtitle} — {selected.issuer}
                  </p>
                </div>
                <a
                  href={encodeURI(selected.file)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-2xl bg-neon-cyan text-black font-bold text-sm flex items-center justify-center gap-2 hover:bg-white transition-colors shrink-0"
                >
                  <ExternalLink size={16} /> Open Full File
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
