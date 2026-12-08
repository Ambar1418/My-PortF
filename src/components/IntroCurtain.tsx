"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroCurtain() {
  const [progress, setProgress] = useState(0);
  const [splitting, setSplitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 18) + 8);
      });
    }, 65);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && !splitting) {
      const t = setTimeout(() => setSplitting(true), 220);
      return () => clearTimeout(t);
    }
  }, [progress, splitting]);

  useEffect(() => {
    if (splitting) {
      const t = setTimeout(() => setDone(true), 950);
      return () => clearTimeout(t);
    }
  }, [splitting]);

  if (done) return null;

  return (
    <AnimatePresence>
      <div
        onClick={() => {
          setProgress(100);
          setSplitting(true);
        }}
        className="fixed inset-0 z-[200] pointer-events-auto overflow-hidden cursor-pointer select-none"
      >
        {/* Left Tear Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: splitting ? "-105%" : "0%" }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 bg-[#040509] bg-cyber-grid border-r border-neon-cyan/40 shadow-[10px_0_40px_rgba(0,243,255,0.2)]"
        >
          {/* Jagged SVG tear edge on the right */}
          <svg
            viewBox="0 0 24 800"
            preserveAspectRatio="none"
            className="absolute top-0 -right-5 h-full w-6 text-[#040509] drop-shadow-[0_0_8px_rgba(0,243,255,0.45)]"
          >
            <path
              d="M0,0 L16,40 L6,90 L20,145 L8,200 L22,260 L5,320 L18,385 L7,450 L21,520 L9,590 L19,660 L6,730 L16,800 L0,800 Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        {/* Right Tear Panel */}
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: splitting ? "105%" : "0%" }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 bg-[#040509] bg-cyber-grid border-l border-neon-purple/40 shadow-[-10px_0_40px_rgba(188,19,254,0.2)]"
        >
          {/* Jagged SVG tear edge on the left */}
          <svg
            viewBox="0 0 24 800"
            preserveAspectRatio="none"
            className="absolute top-0 -left-5 h-full w-6 text-[#040509] drop-shadow-[0_0_8px_rgba(188,19,254,0.45)]"
          >
            <path
              d="M24,0 L8,40 L18,90 L4,145 L16,200 L2,260 L19,320 L6,385 L17,450 L3,520 L15,590 L5,660 L18,730 L8,800 L24,800 Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>

        {/* Center HUD before split */}
        <motion.div
          animate={{ opacity: splitting ? 0 : 1, scale: splitting ? 0.92 : 1 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="text-[11px] font-mono tracking-[0.35em] text-neon-cyan uppercase mb-4">
            AMBAR GUPTA // NEURAL STUDIO
          </div>

          <div className="text-5xl md:text-7xl font-black font-mono text-white tracking-tighter mb-6">
            {progress}
            <span className="text-neon-cyan">%</span>
          </div>

          {/* Progress bar */}
          <div className="w-56 md:w-72 h-1 bg-white/10 rounded-full overflow-hidden mb-5">
            <div
              className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-xs font-mono text-gray-500 tracking-widest uppercase">
            Click anywhere to tear open
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
