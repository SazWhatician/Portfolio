"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import GlassCarousel from "@/components/ui/glass-carousel";
import FramelessNav from "@/components/ui/frameless-nav";
import ArchitecturalGrid from "@/components/ui/architectural-grid";
import { useThemeMode } from "@/lib/use-theme-mode";
import { cozyAudio } from "@/lib/cozy-sound";
import { Sun, Moon, Volume2, VolumeX } from "lucide-react";

const PROJECT_LIST = [
  {
    title: "OCULUS",
    category: "Multimodal AI Forensics",
    tagline: "Real-time forensic proctoring engine & acoustic cadence analyzer for interview integrity.",
    description: "Multimodal proctoring and forensic reasoning engine fusing sub-50ms acoustic prosody heuristics, Mediapipe iris saccade tracking, a gated dual-LLM judge (LLaMA 3.3 & Gemini), and Redis Streams to expose teleprompter reads and AI copilots.",
    year: "2026",
    role: "AI Systems Architect",
    stack: ["Next.js", "FastAPI", "Redis Streams", "PostgreSQL", "Mediapipe", "LLMs"],
    image: "/projects/oculus.jpg",
    liveUrl: "https://github.com/SazWhatician/OCULUS",
    githubUrl: "https://github.com/SazWhatician/OCULUS",
  },
  {
    title: "Dr. Debug",
    category: "Autonomous AI Agent",
    tagline: "Autonomous in-browser AI debugging and full-stack runtime observability agent.",
    description: "AI-powered debugging agent capturing live application errors, network activity, interaction replays, framework state, and Docker backend logs. Integrated with Claude Code, Cursor, and Antigravity via MCP for causal root-cause analysis and targeted patches.",
    year: "2026",
    role: "Creator & Lead Engineer",
    stack: ["TypeScript", "MCP", "Docker", "Web APIs", "Zod"],
    image: "/projects/dr-debug.jpg",
    liveUrl: "https://dr-debug.vercel.app",
    githubUrl: "https://github.com/SazWhatician/Dr.Debug",
  },
  {
    title: "MedScan AI",
    category: "Medical Deep Learning",
    tagline: "Ensemble multi-disease diagnostic platform for skin cancer, pneumonia, and diabetes.",
    description: "Combines EfficientNetV2M, EfficientNetV2S, and ConvNeXt-Base with softmax averaging for skin-cancer classification (0.9609 AUROC), alongside a CNN chest X-ray PneuRecog classifier and ANN diabetes risk predictor via FastAPI and Hugging Face.",
    year: "2026",
    role: "ML & Backend Engineer",
    stack: ["PyTorch", "TensorFlow", "FastAPI", "Hugging Face", "OpenCV"],
    image: "/projects/medscan-ai.jpg",
    liveUrl: "https://med-scan-ai-1p2n.vercel.app/",
    githubUrl: "https://github.com/SazWhatician/MedScan-AI",
  },
  {
    title: "Polaris",
    category: "Academic RAG Intelligence",
    tagline: "End-to-end AI academic intelligence engine synthesizing course notes into structured knowledge.",
    description: "Combines document ingestion, OCR, semantic vector search in Qdrant, RAG, syllabus analysis, and knowledge-gap detection to connect handwritten and visual notes with structured syllabus content for context-aware Q&A.",
    year: "2026",
    role: "AI & Full-Stack Engineer",
    stack: ["FastAPI", "Qdrant", "RAG", "OCR", "LLMs", "TypeScript"],
    image: "/projects/polaris.jpg",
    liveUrl: "https://polaris-one-pied.vercel.app/",
    githubUrl: "https://github.com/SazWhatician/Polaris",
  },
  {
    title: "ENIGMA",
    category: "Full-Stack Club Platform",
    tagline: "Official full-stack platform & DevTalk portal for Enigma Coding Club, VSSUT Burla.",
    description: "Engineered the official coding club and DevTalk platforms featuring REST APIs in Node.js/Express, persistent PostgreSQL storage, event management, and kinetic GSAP animation-driven interactive interfaces.",
    year: "2026",
    role: "Backend Lead & Frontend Developer",
    stack: ["Node.js", "PostgreSQL", "JavaScript", "GSAP", "Express"],
    image: "/projects/enigma.png",
    liveUrl: "https://www.enigmavssut.in",
    githubUrl: "https://github.com/SazWhatician/ENIGMA-WEBSITE",
  },
];

export default function ProjectsPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [isCardFocused, setIsCardFocused] = useState(false);
  const { isNight, toggleTheme, systemTheme } = useThemeMode();

  useEffect(() => {
    setIsMuted(Boolean(cozyAudio.isMuted));
  }, []);

  const toggleSound = () => {
    const muted = cozyAudio.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      cozyAudio.playSnap(3, 1);
    }
  };

  return (
    <main
      className="projects-minimal-root transition-colors duration-500"
      style={{
        backgroundColor: isNight ? "#060a17" : "#ffffff",
        color: isNight ? "#f8fafc" : "#171717",
      }}
    >
      {/* Astrolabe Celestial Compass Navigation */}
      <FramelessNav activeTheme={isNight ? "night" : systemTheme} />

      {/* Architectural Blueprint Drafting Grid - Below layer */}
      <ArchitecturalGrid isNight={isNight} className="z-0" />

      {/* Floating Minimal Header */}
      <header className="projects-minimal-header z-50">
        <Link
          href="/"
          className={`brand-logo no-underline flex items-center gap-2 sm:gap-2.5 leading-none transition-colors ${
            isNight ? "text-white" : "text-neutral-900"
          }`}
          aria-label="Saswat Mohanty Home"
          onClick={() => cozyAudio.playClose()}
        >
          <img
            src="/logo-mark.png"
            alt="Saswat Mohanty Logo"
            className="size-7 sm:size-8 rounded-full object-contain shrink-0"
          />
          <span
            className={`logo-text hidden sm:inline font-['Clash_Display',sans-serif] text-xl font-semibold tracking-tight leading-none ${
              isNight ? "text-white" : "text-neutral-900"
            }`}
          >
            Saswat Mohanty
          </span>
          <span
            className={`logo-badge hidden sm:inline font-mono text-xs leading-none ${
              isNight ? "text-neutral-400" : "text-neutral-500"
            }`}
          >
            ®
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Day / Night Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`projects-minimal-sound px-2.5 py-1.5 sm:px-3.5 sm:py-2 transition-colors ${
              isNight
                ? "text-neutral-200 border-white/20 bg-white/5 hover:bg-white/10"
                : "text-neutral-900 border-neutral-200 bg-white/60 hover:bg-neutral-100"
            }`}
            title={isNight ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle dark and light mode"
          >
            {isNight ? (
              <Sun className="size-3.5 text-amber-300" />
            ) : (
              <Moon className="size-3.5 text-neutral-800" />
            )}
            <span className="hidden sm:inline font-mono text-xs">
              {isNight ? "LIGHT" : "DARK"}
            </span>
          </button>

          {/* Link to About */}
          <Link
            href="/about"
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-colors ${
              isNight
                ? "text-neutral-300 hover:text-white border-white/20 hover:border-white/40 bg-white/5"
                : "text-neutral-600 hover:text-neutral-900 border-neutral-200 hover:border-neutral-400 bg-white/60"
            }`}
            onClick={() => cozyAudio.playSnap(2, 1)}
          >
            <span>About</span>
          </Link>

          {/* Ergonomic Cozy Chime Toggle */}
          <button
            type="button"
            onClick={toggleSound}
            className={`projects-minimal-sound px-2.5 py-1.5 sm:px-3.5 sm:py-2 transition-colors ${
              isNight
                ? "text-neutral-200 border-white/20 bg-white/5 hover:bg-white/10"
                : "text-neutral-900 border-neutral-200 bg-white/60 hover:bg-neutral-100"
            }`}
            title={isMuted ? "Enable cozy sound chimes" : "Mute cozy sound chimes"}
            aria-label="Toggle cozy haptic chimes"
          >
            {isMuted ? (
              <VolumeX className="size-3.5 opacity-50" />
            ) : (
              <Volume2
                className={`size-3.5 ${
                  isNight ? "text-amber-300" : "text-neutral-900"
                }`}
              />
            )}
            <span className="hidden sm:inline font-mono text-xs">
              {isMuted ? "CHIME OFF" : "CHIME ON"}
            </span>
          </button>
        </div>
      </header>

      {/* The Single Section Glass Carousel - Top layer */}
      <section className="projects-minimal-stage relative z-10">
        <GlassCarousel
          items={PROJECT_LIST}
          theme={isNight ? "night" : "white"}
          panelHeight={560}
          className="gc--fullscreen"
          onFocusChange={setIsCardFocused}
        />
      </section>

      {/* Floating Minimal Footer Hint */}
      <footer
        className={`projects-minimal-footer relative z-20 transition-opacity duration-300 ${
          isCardFocused ? "opacity-0 pointer-events-none" : "opacity-100"
        } ${isNight ? "text-neutral-400" : "text-neutral-600"}`}
      >
        <span className="footer-hint">← / → keys or drag to glide • click center to focus</span>
        <span className="footer-brand">Saswat Mohanty Studio © 2026</span>
      </footer>
    </main>
  );
}
