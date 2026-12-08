"use client";

import TopStatus from "@/components/TopStatus";
import BottomNav from "@/components/BottomNav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import PortfolioChatbot from "@/components/PortfolioChatbot";
import IntroCurtain from "@/components/IntroCurtain";
import { useEffect, useState } from "react";

export default function Home() {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-[#050505] bg-cyber-grid">
      {/* Interactive cursor spotlight (itomdev-inspired subtle paint/glow reveal) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 243, 255, 0.08), rgba(188, 19, 254, 0.04) 40%, transparent 70%)`,
        }}
      />

      {/* Ambient dark-theme neural glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-neon-blue/10 blur-[140px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] rounded-full bg-neon-purple/10 blur-[140px]" />
      </div>

      {/* SVG Tear / Split-Curtain Intro */}
      <IntroCurtain />

      <TopStatus />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-24 flex flex-col gap-24 pb-32">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </div>

      <BottomNav />
      <PortfolioChatbot />
    </div>
  );
}
