"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Volume2,
  VolumeX,
  Sun,
  Moon,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { cozyAudio } from "@/lib/cozy-sound";
import TeamMemberCard from "@/components/ui/team-member-card";
import FramelessNav from "@/components/ui/frameless-nav";
import ArchitecturalGrid from "@/components/ui/architectural-grid";
import { useThemeMode } from "@/lib/use-theme-mode";

const PHI = 1.618033988749895;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // 137.507764°

const DISCIPLINES = [
  {
    number: "01",
    title: "Agentic AI & LLM Orchestration",
    description:
      "Designing autonomous multi-agent workflows, MCP tool integrations, and Qdrant RAG pipelines with real-time streaming and causal telemetry.",
    technologies: ["Agentic AI", "RAG", "MCP", "LLMs", "Qdrant", "Redis Streams"],
    diagram: "spatial",
  },
  {
    number: "02",
    title: "Deep Learning & Computer Vision",
    description:
      "Training ensemble CNN & ConvNeXt medical diagnostic classifiers, Mediapipe iris gaze trackers, OCR pipelines, and facial recognition models.",
    technologies: ["PyTorch", "TensorFlow", "OpenCV", "Mediapipe", "CNN / RNN"],
    diagram: "kinetic",
  },
  {
    number: "03",
    title: "Backend & Inference Systems",
    description:
      "Architecting asynchronous FastAPI ML services, Node.js/Express REST APIs, real-time Zoom/Meet/Teams bots, and Dockerized PostgreSQL backends.",
    technologies: ["FastAPI", "Node.js", "PostgreSQL", "Docker", "Python", "SQL"],
    diagram: "acoustics",
  },
  {
    number: "04",
    title: "Interactive Web & Motion UI",
    description:
      "Engineering responsive React and Next.js interfaces elevated with TypeScript, Tailwind CSS, GSAP choreography, and Three.js visualizations.",
    technologies: ["React", "Next.js", "TypeScript", "GSAP", "Tailwind CSS", "Three.js"],
    diagram: "systems",
  },
];

const CHRONOLOGY = [
  {
    period: "Apr 2026 — Nov 2026",
    role: "AI Software Intern — Agentic Systems & Automation",
    studio: "iCeipts Technology",
    location: "Bhubaneswar / Remote",
    highlight:
      "Engineered an agentic recruitment platform, live video/transcript AI proctoring, WhatsApp RAG agents, and Zoom/Meet/Teams crawler bots across real-time inference pipelines.",
  },
  {
    period: "Dec 2025 — Jan 2026",
    role: "Winter Intern — AI/ML & Deep Learning",
    studio: "CTTC, Bhubaneswar",
    location: "Bhubaneswar, Odisha",
    highlight:
      "Applied deep learning models to practical computer vision challenges, focusing on training, evaluation metrics, and designing an AI face detection system.",
  },
  {
    period: "2024 — Present",
    role: "Backend Lead & AI/ML Team Lead",
    studio: "Enigma Coding Club, VSSUT",
    location: "Burla, Odisha",
    highlight:
      "Built the official Enigma Club and DevTalk platforms, and led a 6-member team to engineer AEMS (Academic Evaluation and Marks System) with PostgreSQL and GSAP.",
  },
  {
    period: "2024 — 2028",
    role: "B.Tech in Computer Science & Engineering",
    studio: "Veer Surendra Sai University of Technology (VSSUT) · CGPA 8.47/10",
    location: "Burla, Odisha",
    highlight:
      "Core coursework in Data Structures & Algorithms, DBMS, OOP, Statistics & Probability, Data Mining & Data Warehousing, AI/ML, and Operating Systems.",
  },
];

const CHAPTERS = [
  { id: "01", label: "Profile & Editorial", short: "Identity" },
  { id: "02", label: "02 / Philosophy", short: "Philosophy" },
  { id: "03", label: "03 / Capabilities", short: "Capabilities" },
  { id: "04", label: "04 / Trajectory", short: "Trajectory" },
  { id: "05", label: "05 / Dialogue", short: "Dialogue" },
];

function computeLogSpiral(cx, cy, maxTheta, a, steps = 140) {
  const b = (2 * Math.log(PHI)) / Math.PI;
  let d = "";
  let length = 0;
  let px = 0;
  let py = 0;

  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * maxTheta;
    const r = a * Math.exp(b * th);
    const x = cx + Math.cos(th) * r;
    const y = cy + Math.sin(th) * r;
    if (i === 0) {
      d = `M ${x.toFixed(2)} ${y.toFixed(2)}`;
    } else {
      d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
      length += Math.hypot(x - px, y - py);
    }
    px = x;
    py = y;
  }

  return { d, length: Number(length.toFixed(2)) };
}

/* ============================================================================
   1. REAL-TIME 4D HOPF FIBRATION + 3D OPHANIM ANGELIC GEOMETRY ENGINE
   Zero GC allocations per frame. Clearly legible antique-brass & graphite ink.
   ============================================================================ */
function AngelicOphanimCanvas({ bridgeRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    // 18 Golden-Angle Villarceau fibers on S³
    const FIBERS = 18;
    const SEGS = 44;
    const fiberBuf = new Float32Array(FIBERS * (SEGS + 1) * 4);

    let pIdx = 0;
    for (let f = 0; f < FIBERS; f++) {
      const frac = (f + 0.5) / FIBERS;
      const eta = 0.4 + frac * 0.76;
      const phi = f * GOLDEN_ANGLE;
      const cosE = Math.cos(eta);
      const sinE = Math.sin(eta);
      for (let s = 0; s <= SEGS; s++) {
        const u = (s / SEGS) * Math.PI * 2;
        fiberBuf[pIdx++] = cosE * Math.cos(u);
        fiberBuf[pIdx++] = cosE * Math.sin(u);
        fiberBuf[pIdx++] = sinE * Math.cos(u + phi);
        fiberBuf[pIdx++] = sinE * Math.sin(u + phi);
      }
    }

    // 3 Interlocking Ophanim Angelic Wheels (Radii strictly 1, 1/PHI, 1/PHI²)
    const wheels = [
      { r: 1.46, eyes: 8, ax: 0.45, ay: 0.25, az: 0.12, spd: 0.34, gold: true },
      { r: 1.46 / PHI, eyes: 5, ax: -0.62, ay: 0.68, az: -0.2, spd: -0.52, gold: false },
      { r: 1.46 / (PHI * PHI), eyes: 3, ax: 0.88, ay: -0.36, az: 0.45, spd: 0.78, gold: true },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    let smx = 0;
    let smy = 0;

    const drawWheel = (rad, eyeCount, ax, ay, az, cx, cy, scPx, fov, dilation, rimColor, eyeColor) => {
      const ca = Math.cos(ax), sa = Math.sin(ax);
      const cb = Math.cos(ay), sb = Math.sin(ay);
      const cg = Math.cos(az), sg = Math.sin(az);
      const R = rad * scPx;

      ctx.beginPath();
      const STEPS = 76;
      for (let i = 0; i <= STEPS; i++) {
        const u = (i / STEPS) * Math.PI * 2;
        const x0 = Math.cos(u) * R;
        const y0 = Math.sin(u) * R;
        const y1 = y0 * ca;
        const z1 = y0 * sa;
        const x2 = x0 * cb + z1 * sb;
        const z2 = -x0 * sb + z1 * cb;
        const x3 = x2 * cg - y1 * sg;
        const y3 = x2 * sg + y1 * cg;

        const persp = fov / (fov + z2);
        const px = cx + x3 * persp;
        const py = cy + y3 * persp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rimColor;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Vesica Piscis Eyes along rim
      for (let e = 0; e < eyeCount; e++) {
        const u = (e / eyeCount) * Math.PI * 2;
        const x0 = Math.cos(u) * R;
        const y0 = Math.sin(u) * R;
        const y1 = y0 * ca;
        const z1 = y0 * sa;
        const x2 = x0 * cb + z1 * sb;
        const z2 = -x0 * sb + z1 * cb;
        const x3 = x2 * cg - y1 * sg;
        const y3 = x2 * sg + y1 * cg;

        const persp = fov / (fov + z2);
        const px = cx + x3 * persp;
        const py = cy + y3 * persp;
        const sz = 7.2 * persp;
        const lid = sz * (0.48 + dilation * 0.35);
        const tang = Math.atan2(y3, x3) + Math.PI / 2;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(tang);
        ctx.beginPath();
        ctx.moveTo(-sz, 0);
        ctx.quadraticCurveTo(0, -lid, sz, 0);
        ctx.quadraticCurveTo(0, lid, -sz, 0);
        ctx.strokeStyle = eyeColor;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1.2, sz * 0.24), 0, Math.PI * 2);
        ctx.fillStyle = eyeColor;
        ctx.fill();
        ctx.restore();
      }
    };

    const render = () => {
      const st = bridgeRef.current;
      const vis = Math.max(0, 1 - st.engulf * 1.35);
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (vis > 0.01) {
        const velFactor = Math.min(Math.abs(st.velocity) / 2200, 1);
        t += 0.004 + velFactor * 0.022;
        smx += (st.mx - smx) * 0.05;
        smy += (st.my - smy) * 0.05;

        const p = st.progress;
        const cx = w * (0.52 + Math.sin(p * Math.PI * PHI) * 0.22) + smx * 36;
        const cy = h * (0.48 + Math.cos(p * Math.PI * 1.2) * 0.1) + smy * 28;
        const scPx = Math.min(w, h) * 0.26;
        const fov = 1050;

        // 4D Isoclinic double rotation
        const a4 = t * 0.68 + p * Math.PI * 2.2;
        const b4 = t * 0.45 + smx * 0.85;
        const cosA4 = Math.cos(a4), sinA4 = Math.sin(a4);
        const cosB4 = Math.cos(b4), sinB4 = Math.sin(b4);

        const camX = t * 0.3 + smy * 0.7 + p * 1.4;
        const camY = t * 0.38 - smx * 0.8 + p * 2.0;
        const cX = Math.cos(camX), sX = Math.sin(camX);
        const cY = Math.cos(camY), sY = Math.sin(camY);

        let idx = 0;
        for (let f = 0; f < FIBERS; f++) {
          ctx.beginPath();
          const gold = f % 3 === 0;
          for (let s = 0; s <= SEGS; s++) {
            const x1 = fiberBuf[idx++];
            const x2 = fiberBuf[idx++];
            const x3 = fiberBuf[idx++];
            const x4 = fiberBuf[idx++];

            const rx1 = x1 * cosA4 - x4 * sinA4;
            const rx4 = x1 * sinA4 + x4 * cosA4;
            const rx2 = x2 * cosB4 - x3 * sinB4;
            const rx3 = x2 * sinB4 + x3 * cosB4;

            const s4 = 1.48 / (2.35 - rx4);
            const X = rx1 * s4 * scPx;
            const Y = rx2 * s4 * scPx;
            const Z = rx3 * s4 * scPx;

            const Y1 = Y * cX - Z * sX;
            const Z1 = Y * sX + Z * cX;
            const X2 = X * cY + Z1 * sY;
            const Z2 = -X * sY + Z1 * cY;

            const persp = fov / (fov + Z2);
            const px = cx + X2 * persp;
            const py = cy + Y1 * persp;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }

          ctx.strokeStyle = gold
            ? `rgba(166,134,74,${(0.16 * vis).toFixed(3)})`
            : `rgba(23,23,23,${(0.08 * vis).toFixed(3)})`;
          ctx.lineWidth = gold ? 0.95 : 0.7;
          ctx.stroke();
        }

        for (let i = 0; i < wheels.length; i++) {
          const wh = wheels[i];
          const rimCol = wh.gold
            ? `rgba(166,134,74,${(0.24 * vis).toFixed(3)})`
            : `rgba(23,23,23,${(0.12 * vis).toFixed(3)})`;
          const eyeCol = wh.gold
            ? `rgba(166,134,74,${(0.45 * vis).toFixed(3)})`
            : `rgba(23,23,23,${(0.26 * vis).toFixed(3)})`;

          drawWheel(
            wh.r,
            wh.eyes,
            wh.ax + t * wh.spd + p * 1.7 + smy * 0.5,
            wh.ay + t * wh.spd * 0.72 - smx * 0.55,
            wh.az + p * 1.1,
            cx,
            cy,
            scPx,
            fov,
            velFactor,
            rimCol,
            eyeCol
          );
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [bridgeRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] pointer-events-none w-full h-full"
    />
  );
}

/* ============================================================================
   2. INTERACTIVE METATRON'S CUBE + FRUIT OF LIFE + GOLDEN SPIRAL (Section 02)
   Pixel-exact dash lengths. Hovering snaps to the nearest of the 13 nodes
   and illuminates its connected Platonic chords. Strictly contained 400x400.
   ============================================================================ */
function InteractiveMetatronBlueprint({ isNight = false }) {
  const [hoveredNode, setHoveredNode] = useState(null);

  const { haloCirc, circleCirc, circles, chords, spiral } = useMemo(() => {
    const cx = 200;
    const cy = 200;
    const r = 28;
    const haloR = 178;

    const centers = [{ x: cx, y: cy, tier: 0 }];
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + Math.PI / 6;
      centers.push({ x: cx + Math.cos(a) * (2 * r), y: cy + Math.sin(a) * (2 * r), tier: 1 });
    }
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + Math.PI / 6;
      centers.push({ x: cx + Math.cos(a) * (4 * r), y: cy + Math.sin(a) * (4 * r), tier: 2 });
    }

    const lines = [];
    for (let i = 0; i < centers.length; i++) {
      for (let j = i + 1; j < centers.length; j++) {
        const len = Math.hypot(centers[j].x - centers[i].x, centers[j].y - centers[i].y);
        lines.push({
          a: i,
          b: j,
          x1: centers[i].x.toFixed(2),
          y1: centers[i].y.toFixed(2),
          x2: centers[j].x.toFixed(2),
          y2: centers[j].y.toFixed(2),
          len: Number(len.toFixed(2)),
          inner: centers[i].tier < 2 && centers[j].tier < 2,
        });
      }
    }

    // Calibrated so max r = 163.5px inside 400x400 (never overflows)
    const logSpiral = computeLogSpiral(200, 200, Math.PI * 3.4, 6.2, 130);

    return {
      haloCirc: Number((2 * Math.PI * haloR).toFixed(2)),
      circleCirc: Number((2 * Math.PI * r).toFixed(2)),
      circles: centers.map((c) => ({
        x: c.x,
        y: c.y,
        cx: c.x.toFixed(2),
        cy: c.y.toFixed(2),
        r,
        tier: c.tier,
      })),
      chords: lines,
      spiral: logSpiral,
    };
  }, []);

  const handleSvgMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * 400;
    const sy = ((e.clientY - rect.top) / rect.height) * 400;

    let best = null;
    let bestD = 42;
    for (let i = 0; i < circles.length; i++) {
      const d = Math.hypot(circles[i].x - sx, circles[i].y - sy);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    if (best !== null && best !== hoveredNode) {
      try {
        cozyAudio.playHandpan?.(best, 0.4);
      } catch {}
    }
    setHoveredNode(best);
  };

  return (
    <div className="mt-10 w-full max-w-[340px] mx-auto lg:mx-0">
      <div
        className={`relative rounded-2xl border transition-colors p-4 overflow-hidden ${
          isNight
            ? "border-slate-800 bg-[#090f24]/90 shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
            : "border-black/[0.06] bg-[#faf9f6]/75"
        }`}
      >
        <svg
          viewBox="0 0 400 400"
          fill="none"
          onMouseMove={handleSvgMove}
          onMouseLeave={() => setHoveredNode(null)}
          className="w-full h-auto cursor-crosshair overflow-hidden"
        >
          {/* Outer Celestial Halo */}
          <circle
            cx="200"
            cy="200"
            r="178"
            stroke={isNight ? "rgba(255,255,255,0.18)" : "rgba(23,23,23,0.14)"}
            strokeWidth="1"
            strokeDasharray={haloCirc}
            strokeDashoffset={haloCirc}
            className="metatron-halo"
          />

          {/* 78 Exact Chords of Metatron's Cube */}
          <g>
            {chords.map((l, idx) => {
              const lit = hoveredNode !== null && (l.a === hoveredNode || l.b === hoveredNode);
              return (
                <line
                  key={idx}
                  x1={l.x1}
                  y1={l.y1}
                  x2={l.x2}
                  y2={l.y2}
                  stroke={
                    lit
                      ? isNight
                        ? "#fbbf24"
                        : "#a6864a"
                      : l.inner
                        ? isNight
                          ? "rgba(251,191,36,0.38)"
                          : "rgba(166,134,74,0.34)"
                        : isNight
                          ? "rgba(255,255,255,0.12)"
                          : "rgba(23,23,23,0.11)"
                  }
                  strokeWidth={lit ? "1.35" : l.inner ? "0.85" : "0.6"}
                  strokeDasharray={l.len}
                  strokeDashoffset={l.len}
                  className="metatron-chord transition-colors duration-200"
                />
              );
            })}
          </g>

          {/* 13 Circles of the Fruit of Life */}
          <g>
            {circles.map((c, idx) => {
              const isSelected = hoveredNode === idx;
              return (
                <g key={idx}>
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={c.r}
                    stroke={
                      isSelected
                        ? isNight
                          ? "#fbbf24"
                          : "#a6864a"
                        : c.tier === 0
                          ? isNight
                            ? "#fbbf24"
                            : "#a6864a"
                          : isNight
                            ? "rgba(255,255,255,0.26)"
                            : "rgba(23,23,23,0.24)"
                    }
                    strokeWidth={isSelected ? "1.6" : c.tier === 0 ? "1.2" : "0.8"}
                    strokeDasharray={circleCirc}
                    strokeDashoffset={circleCirc}
                    className="metatron-circle transition-colors duration-200"
                  />
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={isSelected ? "4.2" : "2.1"}
                    fill={
                      isSelected
                        ? isNight
                          ? "#fbbf24"
                          : "#a6864a"
                        : isNight
                          ? "rgba(255,255,255,0.4)"
                          : "rgba(23,23,23,0.38)"
                    }
                    className="transition-all duration-200"
                  />
                </g>
              );
            })}
          </g>

          {/* True Logarithmic Golden Spiral */}
          <path
            d={spiral.d}
            stroke={isNight ? "#ffffff" : "#171717"}
            strokeWidth="1.5"
            strokeDasharray={spiral.length}
            strokeDashoffset={spiral.length}
            className="metatron-spiral"
          />
          <circle cx="200" cy="200" r="3.2" fill={isNight ? "#fbbf24" : "#a6864a"} />
        </svg>

        <div
          className={`mt-2 pt-2 border-t flex items-center justify-between text-[10px] font-mono tracking-[0.18em] ${
            isNight ? "border-white/[0.08] text-neutral-400" : "border-black/[0.06] text-neutral-500"
          }`}
        >
          <span>
            {hoveredNode !== null
              ? `NODE ${String(hoveredNode + 1).padStart(2, "0")} · 12 CHORDS`
              : "METATRON · 78 CHORDS"}
          </span>
          <span className={isNight ? "text-amber-400" : "text-[#a6864a]"}>Φ^(2θ/π)</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3A. LIVE 3D DUAL GOLDEN ICOSAHEDRON + DODECAHEDRON CANVAS (Pillar 01)
   ============================================================================ */
function SpatialPolyhedronCanvas({ hovered }) {
  const canvasRef = useRef(null);
  const hoverRef = useRef(hovered);
  hoverRef.current = hovered;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId = 0;

    // Exact Golden Ratio Icosahedron vertices
    const icoVerts = [
      [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
      [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
      [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
    ].map(([x, y, z]) => {
      const l = Math.hypot(x, y, z);
      return [x / l, y / l, z / l];
    });

    const icoEdges = [];
    for (let i = 0; i < icoVerts.length; i++) {
      for (let j = i + 1; j < icoVerts.length; j++) {
        const d = Math.hypot(
          icoVerts[i][0] - icoVerts[j][0],
          icoVerts[i][1] - icoVerts[j][1],
          icoVerts[i][2] - icoVerts[j][2]
        );
        if (d < 1.15) icoEdges.push([i, j]);
      }
    }

    // Dual Inner Octahedron scaled by 1/PHI
    const innerScale = 1 / PHI;
    const octVerts = [
      [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
    ].map(([x, y, z]) => [x * innerScale, y * innerScale, z * innerScale]);

    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let a = 0;
    const proj = (verts, ax, ay, R, cx, cy) => {
      const ca = Math.cos(ax), sa = Math.sin(ax);
      const cb = Math.cos(ay), sb = Math.sin(ay);
      return verts.map(([x, y, z]) => {
        const y1 = y * ca - z * sa;
        const z1 = y * sa + z * ca;
        const x2 = x * cb + z1 * sb;
        const z2 = -x * sb + z1 * cb;
        const sc = 3.2 / (3.2 + z2);
        return [cx + x2 * R * sc, cy + y1 * R * sc, z2];
      });
    };

    const draw = () => {
      const w = canvas.parentElement?.clientWidth || 300;
      const h = canvas.parentElement?.clientHeight || 160;
      ctx.clearRect(0, 0, w, h);

      a += hoverRef.current ? 0.022 : 0.008;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.36;

      // Bounding equatorial halo
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(166,134,74,0.22)";
      ctx.lineWidth = 0.85;
      ctx.setLineDash([3, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner Golden Octahedron (counter-rotating)
      const pOct = proj(octVerts, -a * 1.25, -a * 0.85, R, cx, cy);
      ctx.beginPath();
      for (const [i, j] of octEdges) {
        ctx.moveTo(pOct[i][0], pOct[i][1]);
        ctx.lineTo(pOct[j][0], pOct[j][1]);
      }
      ctx.strokeStyle = "rgba(166,134,74,0.58)";
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Outer Golden Icosahedron
      const pIco = proj(icoVerts, a * 0.72, a, R, cx, cy);
      for (const [i, j] of icoEdges) {
        const front = (pIco[i][2] + pIco[j][2]) * 0.5 < 0.08;
        ctx.beginPath();
        ctx.moveTo(pIco[i][0], pIco[i][1]);
        ctx.lineTo(pIco[j][0], pIco[j][1]);
        ctx.strokeStyle = front ? "rgba(23,23,23,0.82)" : "rgba(23,23,23,0.18)";
        ctx.lineWidth = front ? 1.1 : 0.75;
        ctx.stroke();
      }

      for (const [px, py, pz] of pIco) {
        ctx.beginPath();
        ctx.arc(px, py, pz < 0.08 ? 2.4 : 1.4, 0, Math.PI * 2);
        ctx.fillStyle = pz < 0.08 ? "#a6864a" : "rgba(23,23,23,0.25)";
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="w-full h-full block" />;
}

/* ============================================================================
   3B. STRICTLY CONTAINED EQUATION CHAMBERS FOR ALL 4 CAPABILITIES
   Every coordinate mathematically bounded inside viewBox + overflow-hidden
   ============================================================================ */
function DisciplineChamber({ type, hovered }) {
  const geom = useMemo(() => {
    if (type === "kinetic") {
      // Exact 3:5 Fibonacci Lissajous Attractor bounded strictly in 320x160
      let d = "";
      let len = 0;
      let px = 0;
      let py = 0;
      for (let i = 0; i <= 240; i++) {
        const u = (i / 240) * Math.PI * 2;
        const x = 160 + Math.sin(3 * u + Math.PI / 2) * 114;
        const y = 80 + Math.sin(5 * u) * 54;
        if (i === 0) d = `M ${x.toFixed(2)} ${y.toFixed(2)}`;
        else {
          d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
          len += Math.hypot(x - px, y - py);
        }
        px = x;
        py = y;
      }
      return { path: d, length: Number(len.toFixed(2)) };
    }

    if (type === "acoustics") {
      // 3 Euler-Bernoulli Modal Eigenmodes scaled by 1, 1/PHI, 1/PHI² around y=80
      const buildWave = (n, amp) => {
        let d = "";
        for (let i = 0; i <= 96; i++) {
          const frac = i / 96;
          const x = 24 + frac * 272;
          const y = 80 - Math.sin(n * Math.PI * frac) * amp;
          d += i === 0 ? `M ${x.toFixed(2)} ${y.toFixed(2)}` : ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
        }
        return d;
      };
      return {
        m1: buildWave(1, 52),
        m2: buildWave(2, 52 / PHI),
        m3: buildWave(3, 52 / (PHI * PHI)),
      };
    }

    return {};
  }, [type]);

  if (type === "spatial") {
    return <SpatialPolyhedronCanvas hovered={hovered} />;
  }

  if (type === "kinetic") {
    const seg = Number((geom.length * 0.16).toFixed(2));
    const gap = Number((geom.length - seg).toFixed(2));
    return (
      <svg viewBox="0 0 320 160" fill="none" className="w-full h-full overflow-hidden">
        <line x1="20" y1="80" x2="300" y2="80" stroke="rgba(23,23,23,0.08)" strokeWidth="0.8" />
        <line x1="160" y1="14" x2="160" y2="146" stroke="rgba(23,23,23,0.08)" strokeWidth="0.8" />
        <path d={geom.path} stroke="rgba(23,23,23,0.2)" strokeWidth="1" />
        <path
          d={geom.path}
          data-len={geom.length}
          stroke="#a6864a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${seg} ${gap}`}
          className="kinetic-comet"
        />
        <circle cx="160" cy="80" r="3" fill="#171717" />
      </svg>
    );
  }

  if (type === "acoustics") {
    return (
      <svg viewBox="0 0 320 160" fill="none" className="w-full h-full overflow-hidden">
        <line x1="24" y1="80" x2="296" y2="80" stroke="rgba(23,23,23,0.14)" strokeWidth="0.8" />
        <path d={geom.m1} stroke="#171717" strokeWidth="1.3" className="acoustic-wave-1" />
        <path d={geom.m2} stroke="#a6864a" strokeWidth="1.2" className="acoustic-wave-2" />
        <path d={geom.m3} stroke="rgba(23,23,23,0.36)" strokeWidth="0.95" className="acoustic-wave-3" />
        <circle cx="24" cy="80" r="2.8" fill="#171717" />
        <circle cx="296" cy="80" r="2.8" fill="#171717" />
        <circle cx="160" cy="80" r="2.4" fill="#a6864a" />
      </svg>
    );
  }

  // Exact Golden Rectangle Subdivision bounded strictly inside 320x160
  return (
    <svg viewBox="0 0 320 160" fill="none" className="w-full h-full overflow-hidden">
      <g transform="translate(55 15)">
        <rect x="0" y="0" width="210" height="129.8" stroke="#171717" strokeWidth="1.05" />
        <line x1="129.8" y1="0" x2="129.8" y2="129.8" stroke="rgba(23,23,23,0.38)" strokeWidth="0.9" />
        <line x1="129.8" y1="80.2" x2="210" y2="80.2" stroke="rgba(23,23,23,0.32)" strokeWidth="0.85" />
        <line x1="160.4" y1="80.2" x2="160.4" y2="129.8" stroke="rgba(23,23,23,0.28)" strokeWidth="0.8" />
        <line x1="129.8" y1="99.1" x2="160.4" y2="99.1" stroke="rgba(23,23,23,0.25)" strokeWidth="0.75" />
        <path
          d="M 0 129.8 A 129.8 129.8 0 0 1 129.8 0 A 80.2 80.2 0 0 1 210 80.2 A 49.6 49.6 0 0 1 160.4 129.8 A 30.6 30.6 0 0 1 129.8 99.1 A 18.9 18.9 0 0 1 148.7 80.2"
          stroke="#a6864a"
          strokeWidth="1.6"
        />
        <circle cx="152" cy="94.6" r="3" fill="#a6864a" />
        <circle cx="152" cy="94.6" r="8" stroke="rgba(166,134,74,0.45)" strokeWidth="0.9" className="systems-pulse" />
      </g>
    </svg>
  );
}

/* ============================================================================
   4. SECTION 05 ENGULFED SANCTUARY — 144-NODE GOLDEN PHYLLOTAXIS & OPHANIM HALO
   All coordinates strictly bounded inside 640x640, exact pixel dash lengths
   ============================================================================ */
function EngulfedAngelicSanctuarySVG({ shockRef }) {
  const geom = useMemo(() => {
    const cx = 320;
    const cy = 320;

    // 144 (Fibonacci F_12) Golden-Angle Phyllotaxis Nodes (max r = 228 inside 640x640)
    const seeds = Array.from({ length: 144 }, (_, i) => {
      const k = i + 1;
      const r = 19 * Math.sqrt(k);
      const a = k * GOLDEN_ANGLE;
      return {
        x: (cx + Math.cos(a) * r).toFixed(2),
        y: (cy + Math.sin(a) * r).toFixed(2),
        r: (1.1 + (k / 144) * 1.45).toFixed(2),
        op: (0.16 + (1 - k / 144) * 0.48).toFixed(2),
      };
    });

    // 13 Ophanim Vesica Piscis Eyes along outer wheel (r = 268)
    const outerR = 268;
    const midR = Number((outerR / PHI).toFixed(2));
    const innerR = Number((outerR / (PHI * PHI)).toFixed(2));

    const eyes = Array.from({ length: 13 }, (_, i) => {
      const a = (i / 13) * Math.PI * 2;
      return {
        x: (cx + Math.cos(a) * outerR).toFixed(2),
        y: (cy + Math.sin(a) * outerR).toFixed(2),
        deg: ((a * 180) / Math.PI + 90).toFixed(2),
      };
    });

    // Logarithmic Golden Spiral calibrated to max r = 242px inside 640x640
    const spiral = computeLogSpiral(320, 320, Math.PI * 3.5, 8.3, 150);

    return {
      seeds,
      eyes,
      outerR,
      outerCirc: Number((2 * Math.PI * outerR).toFixed(2)),
      midR,
      innerR,
      innerCirc: Number((2 * Math.PI * innerR).toFixed(2)),
      spiral,
    };
  }, []);

  return (
    <svg viewBox="0 0 640 640" fill="none" className="w-full h-full overflow-hidden">
      {/* CTA Overdrive Shockwave */}
      <circle ref={shockRef} cx="320" cy="320" r="185" stroke="#e5cca0" strokeWidth="1.2" opacity="0" />

      {/* Outer Ophanim Wheel with 13 Vesica Piscis Eyes */}
      <g className="sanctuary-ring-1">
        <circle
          cx="320"
          cy="320"
          r={geom.outerR}
          stroke="rgba(229,204,160,0.28)"
          strokeWidth="1"
          strokeDasharray={geom.outerCirc}
          strokeDashoffset={geom.outerCirc}
          className="sanctuary-draw"
        />
        {geom.eyes.map((eye, idx) => (
          <g key={idx} transform={`translate(${eye.x} ${eye.y}) rotate(${eye.deg})`}>
            <path
              d="M -9 0 Q 0 -5.5 9 0 Q 0 5.5 -9 0 Z"
              stroke="rgba(229,204,160,0.52)"
              strokeWidth="0.95"
              fill="#09090b"
            />
            <circle cx="0" cy="0" r="1.9" fill="#e5cca0" />
          </g>
        ))}
      </g>

      {/* Middle Phi-Scaled Wheel */}
      <g className="sanctuary-ring-2">
        <circle
          cx="320"
          cy="320"
          r={geom.midR}
          stroke="rgba(247,242,235,0.18)"
          strokeWidth="0.95"
          strokeDasharray="3 8"
        />
        <polygon
          points="320,154.4 463.4,402.8 176.6,402.8"
          stroke="rgba(229,204,160,0.2)"
          strokeWidth="0.85"
        />
        <polygon
          points="320,485.6 463.4,237.2 176.6,237.2"
          stroke="rgba(247,242,235,0.12)"
          strokeWidth="0.75"
        />
      </g>

      {/* Inner Phi² Wheel */}
      <g className="sanctuary-ring-3">
        <circle
          cx="320"
          cy="320"
          r={geom.innerR}
          stroke="rgba(229,204,160,0.34)"
          strokeWidth="1"
          strokeDasharray={geom.innerCirc}
          strokeDashoffset={geom.innerCirc}
          className="sanctuary-draw"
        />
      </g>

      {/* Logarithmic Golden Spiral */}
      <path
        d={geom.spiral.d}
        stroke="rgba(229,204,160,0.56)"
        strokeWidth="1.25"
        strokeDasharray={geom.spiral.length}
        strokeDashoffset={geom.spiral.length}
        className="sanctuary-draw"
      />

      {/* 144 Golden-Angle Phyllotaxis Sunburst */}
      <g className="sanctuary-phyllotaxis">
        {geom.seeds.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#e5cca0"
            fillOpacity={s.op}
            className="sanctuary-dot"
          />
        ))}
      </g>
    </svg>
  );
}

function ScrubParagraph({ text, isNight = false, className = "" }) {
  return (
    <p className={className}>
      {text.split(" ").map((word, idx) => (
        <span
          key={idx}
          className={`manifesto-word inline-block mr-[0.28em] transition-colors duration-500 ${
            isNight
              ? "text-neutral-100 opacity-50"
              : "text-neutral-900 opacity-35"
          }`}
        >
          {word}
        </span>
      ))}
    </p>
  );
}

export default function AboutPage() {
  const [isMuted, setIsMuted] = useState(false);
  const [activeSection, setActiveSection] = useState("01");
  const [hoveredDiscipline, setHoveredDiscipline] = useState(null);
  const [activeChronoIdx, setActiveChronoIdx] = useState(null);
  const [isEngulfed, setIsEngulfed] = useState(false);
  const { isNight, toggleTheme, systemTheme } = useThemeMode();

  const pageRef = useRef(null);
  const topProgressRef = useRef(null);
  const scrollPctRef = useRef(null);
  const spineFillRef = useRef(null);
  const spineNodeRef = useRef(null);
  const engulfSectionRef = useRef(null);
  const engulfVesselRef = useRef(null);
  const engulfInnerRef = useRef(null);
  const engulfHaloRef = useRef(null);
  const engulfGlowRef = useRef(null);
  const engulfShockRef = useRef(null);
  const engulfCtaRef = useRef(null);
  const eqBarsRef = useRef(null);
  const sanctuaryLoopsRef = useRef([]);

  const bridgeRef = useRef({
    progress: 0,
    velocity: 0,
    mx: 0,
    my: 0,
    engulf: 0,
  });

  const toggleSound = () => {
    const muted = cozyAudio.toggleMute();
    setIsMuted(muted);
    if (!muted) cozyAudio.playSnap(3, 1);
  };

  const scrollToChapter = (id) => {
    const el = document.querySelector(`[data-chapter="${id}"]`);
    if (!el) return;
    try {
      cozyAudio.playHarpGlissando?.({
        direction: 1,
        count: 5,
        startIndex: Math.max(2, Number(id) + 2),
        velocity: 0.6,
        spread: 0.044,
      });
    } catch {}
    const top = el.getBoundingClientRect().top + window.scrollY - (id === "05" ? 0 : 88);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleRowEnter = (e) => {
    const curtain = e.currentTarget.querySelector(".chrono-curtain");
    if (!curtain) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY - rect.top < rect.height / 2;
    gsap.fromTo(
      curtain,
      { yPercent: fromTop ? -101 : 101 },
      { yPercent: 0, duration: 0.44, ease: "expo.out", overwrite: true }
    );
  };

  const handleRowLeave = (e) => {
    const curtain = e.currentTarget.querySelector(".chrono-curtain");
    if (!curtain) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const toTop = e.clientY - rect.top < rect.height / 2;
    gsap.to(curtain, {
      yPercent: toTop ? -101 : 101,
      duration: 0.36,
      ease: "power3.inOut",
      overwrite: true,
    });
  };

  // Play serene entry chime on mount & sync initial mute state
  useEffect(() => {
    setIsMuted(Boolean(cozyAudio.isMuted));
    const timer = setTimeout(() => {
      try {
        cozyAudio.playEntry?.();
      } catch {}
    }, 380);
    return () => clearTimeout(timer);
  }, []);

  // Sync Day / Night Scale with Audio Palette & document overscroll background cleanly
  useEffect(() => {
    try {
      cozyAudio.setTheme?.(isNight || isEngulfed ? "night" : systemTheme);
    } catch {}
    const prevBg = document.documentElement.style.backgroundColor;
    document.documentElement.style.backgroundColor = isNight || isEngulfed ? "#060a17" : "#ffffff";
    return () => {
      document.documentElement.style.backgroundColor = prevBg;
    };
  }, [isNight, isEngulfed, systemTheme]);

  // Header live acoustic equalizer bars
  useEffect(() => {
    if (!eqBarsRef.current) return;
    const bars = eqBarsRef.current.querySelectorAll(".eq-bar");
    gsap.killTweensOf(bars);

    if (isMuted) {
      gsap.to(bars, { scaleY: 0.16, duration: 0.35, ease: "power2.out" });
      return;
    }

    bars.forEach((bar, i) => {
      gsap.to(bar, {
        scaleY: 0.28 + ((i % 3) + 1) * 0.24,
        duration: 0.36 + i * 0.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => gsap.killTweensOf(bars);
  }, [isMuted]);

  // Global pointer tracking for 4D Canvas (zero React re-renders)
  useEffect(() => {
    const onMove = (e) => {
      bridgeRef.current.mx = e.clientX / window.innerWidth - 0.5;
      bridgeRef.current.my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Master GSAP + ScrollTrigger Engine
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Header entrance
      gsap.from(".studio-header-item", {
        y: -12,
        opacity: 0,
        duration: 0.72,
        stagger: 0.055,
        ease: "expo.out",
        clearProps: "transform",
      });

      // Global scroll progress telemetry (DOM-direct, zero setState)
      ScrollTrigger.create({
        trigger: pageRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          bridgeRef.current.progress = self.progress;
          bridgeRef.current.velocity = self.getVelocity();
          if (topProgressRef.current) {
            gsap.set(topProgressRef.current, { scaleX: self.progress });
          }
          if (scrollPctRef.current) {
            scrollPctRef.current.textContent = `${String(Math.round(self.progress * 100)).padStart(2, "0")}%`;
          }
        },
      });

      const onScrollEnd = () => {
        bridgeRef.current.velocity = 0;
      };
      ScrollTrigger.addEventListener("scrollEnd", onScrollEnd);

      // Chapter wayfinding
      document.querySelectorAll("[data-chapter]").forEach((el) => {
        const id = el.getAttribute("data-chapter");
        ScrollTrigger.create({
          trigger: el,
          start: "top 52%",
          end: "bottom 52%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      // Architectural hairlines
      gsap.utils.toArray(".arch-rule").forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "expo.inOut",
            transformOrigin: "left center",
            scrollTrigger: { trigger: rule, start: "top 92%", once: true },
          }
        );
      });

      // Section heading masked reveals
      gsap.utils.toArray(".heading-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      // =========================================================================
      // SECTION 02: METATRON'S CUBE CONSTRUCTION + INK ILLUMINATION + METRICS
      // =========================================================================
      gsap.to(".manifesto-word", {
        opacity: 1,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".manifesto-copy",
          start: "top 82%",
          end: "bottom 58%",
          scrub: 0.5,
        },
      });

      const metatronTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".manifesto-section",
          start: "top 78%",
          once: true,
        },
      });

      metatronTl
        .to(".metatron-halo", { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }, 0)
        .to(".metatron-circle", { strokeDashoffset: 0, stagger: 0.035, duration: 0.8, ease: "power2.out" }, 0.15)
        .to(".metatron-chord", { strokeDashoffset: 0, stagger: 0.006, duration: 0.9, ease: "power2.out" }, 0.35)
        .to(".metatron-spiral", { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, 0.6);

      // Metric counters
      gsap.utils.toArray(".metric-value").forEach((el) => {
        const target = parseFloat(el.getAttribute("data-target"));
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const pad = el.getAttribute("data-pad") === "true";
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            const text =
              decimals > 0
                ? counter.val.toFixed(decimals)
                : `${pad ? String(Math.round(counter.val)).padStart(2, "0") : Math.round(counter.val)}`;
            el.textContent = `${text}${suffix}`;
          },
        });
      });

      // =========================================================================
      // SECTION 03: CAPABILITIES ENTRANCE + EXACT SVG-ORIGIN PARAMETRIC LOOPS
      // =========================================================================
      gsap.fromTo(
        ".discipline-card",
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.11,
          ease: "expo.out",
          scrollTrigger: { trigger: ".disciplines-grid", start: "top 84%", once: true },
        }
      );

      // Kinetic comet (exact pixel dashoffset loop)
      const comet = document.querySelector(".kinetic-comet");
      if (comet) {
        const totalLen = parseFloat(comet.getAttribute("data-len") || "800");
        gsap.fromTo(
          comet,
          { strokeDashoffset: 0 },
          { strokeDashoffset: -totalLen, duration: 5.5, repeat: -1, ease: "none" }
        );
      }

      // Acoustic Euler-Bernoulli waves pivoted strictly on centerline y=80
      gsap.to(".acoustic-wave-1", {
        scaleY: -1,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        svgOrigin: "160 80",
      });
      gsap.to(".acoustic-wave-2", {
        scaleY: -1,
        duration: 2.2 / PHI,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        svgOrigin: "160 80",
      });
      gsap.to(".acoustic-wave-3", {
        scaleY: -1,
        duration: 2.2 / (PHI * PHI),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        svgOrigin: "160 80",
      });

      // Systems golden eye pulse
      gsap.to(".systems-pulse", {
        scale: 1.55,
        opacity: 0.1,
        duration: 1.618,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        svgOrigin: "152 94.6",
      });

      // =========================================================================
      // SECTION 04: CHRONOLOGY PLUMB SPINE + VESICA EYE DILATIONS
      // =========================================================================
      ScrollTrigger.create({
        trigger: ".chrono-list",
        start: "top 75%",
        end: "bottom 58%",
        scrub: 0.5,
        onUpdate: (self) => {
          if (spineFillRef.current) {
            gsap.set(spineFillRef.current, { scaleY: self.progress });
          }
          if (spineNodeRef.current) {
            gsap.set(spineNodeRef.current, { top: `${self.progress * 100}%` });
          }
        },
      });

      gsap.utils.toArray(".chrono-row").forEach((row) => {
        const eye = row.querySelector(".chrono-vesica-eye");
        gsap.fromTo(
          row.querySelectorAll(".chrono-col"),
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 88%", once: true },
          }
        );

        if (eye) {
          gsap.fromTo(
            eye,
            { scaleY: 0.1, opacity: 0.25 },
            {
              scaleY: 1,
              opacity: 1,
              duration: 0.55,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: row,
                start: "top 72%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // =========================================================================
      // SECTION 05: BULLETPROOF FULL-SCREEN ENGULF (NO STICKY, NO WHITE AFTER)
      // Section 05 IS the bottom of the page (min-h-screen). As it scrolls in,
      // the rounded obsidian card swells edge-to-edge to 100vw × 100vh.
      // =========================================================================
      const engulfTl = gsap.timeline({
        scrollTrigger: {
          trigger: engulfSectionRef.current,
          start: "top 92%",
          end: "top 2%",
          scrub: 0.45,
          onUpdate: (self) => {
            bridgeRef.current.engulf = self.progress;
            const willEngulf = self.progress > 0.55;
            setIsEngulfed((prev) => {
              if (!prev && willEngulf) {
                try {
                  cozyAudio.playSingingBowl?.(0);
                } catch {}
              }
              return willEngulf;
            });
          },
        },
      });

      engulfTl
        .fromTo(
          engulfVesselRef.current,
          { clipPath: "inset(36px 5vw 36px 5vw round 32px)" },
          { clipPath: "inset(0px 0vw 0px 0vw round 0px)", duration: 1, ease: "power2.inOut" },
          0
        )
        .fromTo(
          engulfInnerRef.current,
          { scale: 0.94 },
          { scale: 1, duration: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          engulfHaloRef.current,
          { scale: 0.78, opacity: 0.4 },
          { scale: 1, opacity: 0.92, duration: 1, ease: "power2.out" },
          0
        )
        .to(
          ".sanctuary-draw",
          { strokeDashoffset: 0, stagger: 0.08, duration: 0.85, ease: "none" },
          0.1
        )
        .fromTo(
          ".sanctuary-dot",
          { scale: 0, transformOrigin: "center center" },
          { scale: 1, stagger: { amount: 0.45, from: "start" }, duration: 0.4, ease: "back.out(1.6)" },
          0.18
        );

      // Exact svgOrigin rotations inside Engulfed Sanctuary (zero wobble)
      const l1 = gsap.to(".sanctuary-ring-1", { rotation: 360, duration: 55, repeat: -1, ease: "none", svgOrigin: "320 320" });
      const l2 = gsap.to(".sanctuary-ring-2", { rotation: -360, duration: 34, repeat: -1, ease: "none", svgOrigin: "320 320" });
      const l3 = gsap.to(".sanctuary-ring-3", { rotation: 360, duration: 21, repeat: -1, ease: "none", svgOrigin: "320 320" });
      const l4 = gsap.to(".sanctuary-phyllotaxis", { rotation: 360, duration: 89, repeat: -1, ease: "none", svgOrigin: "320 320" });
      sanctuaryLoopsRef.current = [l1, l2, l3, l4];

      // Ambient Glow + Magnetic Overdrive CTA inside Section 05
      const vessel = engulfVesselRef.current;
      const glow = engulfGlowRef.current;
      const cta = engulfCtaRef.current;
      const cleanups = [];

      if (vessel && glow) {
        const gx = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3.out" });
        const gy = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3.out" });
        const onMove = (e) => {
          const rect = vessel.getBoundingClientRect();
          gx(e.clientX - rect.left - 280);
          gy(e.clientY - rect.top - 280);
        };
        vessel.addEventListener("mousemove", onMove);
        cleanups.push(() => vessel.removeEventListener("mousemove", onMove));
      }

      if (cta) {
        const cx = gsap.quickTo(cta, "x", { duration: 0.36, ease: "power3.out" });
        const cy = gsap.quickTo(cta, "y", { duration: 0.36, ease: "power3.out" });

        const onMove = (e) => {
          const rect = cta.getBoundingClientRect();
          cx((e.clientX - (rect.left + rect.width / 2)) * 0.25);
          cy((e.clientY - (rect.top + rect.height / 2)) * 0.25);
        };

        const onEnter = () => {
          try {
            cozyAudio.playWindChimeBreeze?.(0.75);
          } catch {}
          sanctuaryLoopsRef.current.forEach((tw) => gsap.to(tw, { timeScale: 4.5, duration: 0.65, ease: "power2.out" }));
          if (engulfShockRef.current) {
            gsap.fromTo(
              engulfShockRef.current,
              { scale: 0.55, opacity: 0.6, svgOrigin: "320 320" },
              { scale: 1.45, opacity: 0, duration: 0.95, ease: "expo.out", svgOrigin: "320 320" }
            );
          }
        };

        const onLeave = () => {
          cx(0);
          cy(0);
          sanctuaryLoopsRef.current.forEach((tw) => gsap.to(tw, { timeScale: 1, duration: 1.0, ease: "power3.out" }));
        };

        cta.addEventListener("mousemove", onMove);
        cta.addEventListener("mouseenter", onEnter);
        cta.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          cta.removeEventListener("mousemove", onMove);
          cta.removeEventListener("mouseenter", onEnter);
          cta.removeEventListener("mouseleave", onLeave);
        });
      }

      return () => {
        ScrollTrigger.removeEventListener("scrollEnd", onScrollEnd);
        cleanups.forEach((fn) => fn());
      };
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const activeChapterObj = CHAPTERS.find((c) => c.id === activeSection) || CHAPTERS[0];

  return (
    <div
      ref={pageRef}
      className={`relative min-h-screen selection:bg-neutral-900 selection:text-white overflow-x-clip transition-colors duration-700 ${
        isNight || isEngulfed ? "bg-[#060a17] text-white" : "bg-white text-neutral-900"
      }`}
    >
      {/* Astrolabe Celestial Compass Navigation */}
      <FramelessNav activeTheme={isNight || isEngulfed ? "night" : "sunset"} />

      {/* Architectural Drafting Matrix Background */}
      <ArchitecturalGrid isNight={isNight || isEngulfed} />

      {/* =========================================================================
          4D HOPF FIBRATION + 3D OPHANIM ANGELIC GEOMETRY CANVAS
          ========================================================================= */}
      <AngelicOphanimCanvas bridgeRef={bridgeRef} />

      {/* =========================================================================
          AMBIENT ARCHITECTURAL STUDIO LIGHT VIGNETTES (Radial gradient, zero blur cost)
          ========================================================================= */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute top-10 left-1/2 -translate-x-1/2 w-[min(95vw,820px)] h-[min(95vw,820px)] rounded-full transition-opacity duration-700"
          style={{
            background:
              isNight || isEngulfed
                ? "radial-gradient(circle, rgba(30,27,75,0.28) 0%, rgba(30,27,75,0) 70%)"
                : "radial-gradient(circle, rgba(247,242,235,0.85) 0%, rgba(247,242,235,0) 70%)",
          }}
        />
        <div
          className="hidden sm:block absolute bottom-1/4 right-1/4 w-[620px] h-[620px] rounded-full transition-opacity duration-700"
          style={{
            background:
              isNight || isEngulfed
                ? "radial-gradient(circle, rgba(245,158,11,0.06) 0%, rgba(245,158,11,0) 70%)"
                : "radial-gradient(circle, rgba(237,229,216,0.55) 0%, rgba(237,229,216,0) 70%)",
          }}
        />
      </div>

      {/* =========================================================================
          INTERACTIVE CHAPTER WAYFINDING RAIL (XL+)
          ========================================================================= */}
      <nav
        aria-label="Page chapters"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-3"
      >
        {CHAPTERS.map((chap) => {
          const isActive = activeSection === chap.id;
          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => scrollToChapter(chap.id)}
              onMouseEnter={() => {
                try {
                  cozyAudio.playHover?.(Number(chap.id));
                } catch {}
              }}
              className="group flex items-center gap-3 cursor-pointer py-1 focus:outline-none"
              aria-label={`Jump to ${chap.label}`}
            >
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.22em] transition-all duration-300 ${isActive
                    ? isNight || isEngulfed
                      ? "opacity-100 text-[#e5cca0] translate-x-0"
                      : "opacity-100 text-neutral-900 translate-x-0"
                    : isNight || isEngulfed
                      ? "opacity-0 group-hover:opacity-85 text-neutral-400 translate-x-2 group-hover:translate-x-0"
                      : "opacity-0 group-hover:opacity-85 text-neutral-500 translate-x-2 group-hover:translate-x-0"
                  }`}
              >
                {chap.id} · {chap.short}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${isActive
                    ? isNight || isEngulfed
                      ? "w-6 h-1.5 bg-[#e5cca0]"
                      : "w-6 h-1.5 bg-neutral-900"
                    : isNight || isEngulfed
                      ? "size-1.5 bg-white/30 group-hover:bg-white/75"
                      : "size-1.5 bg-neutral-900/25 group-hover:bg-neutral-900/75"
                  }`}
              />
            </button>
          );
        })}
        <span
          ref={scrollPctRef}
          className={`mt-2 text-[10px] font-mono tracking-widest tabular-nums transition-colors duration-500 ${isNight || isEngulfed ? "text-neutral-500" : "text-neutral-400"
            }`}
        >
          00%
        </span>
      </nav>

      {/* Floating Ergonomic Controls: Theme Switcher & Sound Chime Toggle */}
      <div className="fixed top-4 right-3 sm:top-5 sm:right-6 z-40 pointer-events-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          className={`inline-flex items-center justify-center gap-1.5 size-9 sm:size-auto sm:px-3 sm:py-1.5 rounded-full border transition-all text-xs font-mono shadow-sm backdrop-blur-md cursor-pointer ${
            isNight || isEngulfed
              ? "border-white/15 text-neutral-200 bg-[#090f24]/80 hover:bg-white/15"
              : "border-neutral-200/90 text-neutral-700 bg-white/85 hover:bg-neutral-100 hover:text-black"
          }`}
          title={isNight ? "Switch to light theme" : "Switch to dark theme"}
          aria-label="Toggle theme mode"
        >
          {isNight ? (
            <Sun className="size-3.5 text-amber-300" />
          ) : (
            <Moon className="size-3.5 text-neutral-700" />
          )}
          <span className="hidden sm:inline font-mono">
            {isNight ? "LIGHT" : "DARK"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleSound}
          className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 size-9 sm:size-auto sm:px-3.5 sm:py-1.5 rounded-full border transition-all text-xs font-mono shadow-sm backdrop-blur-md cursor-pointer ${
            isNight || isEngulfed
              ? "border-white/15 text-neutral-200 bg-[#090f24]/80 hover:bg-white/15"
              : "border-neutral-200/90 text-neutral-700 bg-white/85 hover:bg-neutral-100 hover:text-black"
          }`}
          title={isMuted ? "Enable sound chimes" : "Mute sound chimes"}
          aria-label="Toggle sound chimes"
        >
          {isMuted ? (
            <VolumeX className="size-3.5 text-neutral-400" />
          ) : (
            <Volume2 className={`size-3.5 ${isNight || isEngulfed ? "text-[#e5cca0]" : "text-neutral-900"}`} />
          )}
          <svg
            ref={eqBarsRef}
            aria-hidden="true"
            viewBox="0 0 16 12"
            className="hidden sm:block w-3.5 h-3"
          >
            <rect x="1" y="1" width="2" height="10" rx="1" className="eq-bar fill-current origin-bottom" />
            <rect x="5" y="1" width="2" height="10" rx="1" className="eq-bar fill-current origin-bottom" />
            <rect x="9" y="1" width="2" height="10" rx="1" className="eq-bar fill-current origin-bottom" />
            <rect x="13" y="1" width="2" height="10" rx="1" className="eq-bar fill-current origin-bottom" />
          </svg>
          <span className="hidden sm:inline font-mono">
            {isMuted ? "CHIME OFF" : "CHIME ON"}
          </span>
        </button>
      </div>

      {/* Top Hairline Scroll Progress Bar (Minimal 2px line, zero banner) */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none">
        <div
          ref={topProgressRef}
          className={`h-full w-full origin-left scale-x-0 will-change-transform transition-colors duration-500 ${
            isNight || isEngulfed ? "bg-[#e5cca0]" : "bg-neutral-900"
          }`}
        />
      </div>

      {/* =========================================================================
          SECTIONS 01 – 04: ARCHITECTURAL EDITORIAL CANVAS
          ========================================================================= */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-28 sm:pt-32 pb-16">
        {/* =========================================================================
            SECTION 01: HERO MONOGRAPH CARD
            ========================================================================= */}
        <section data-chapter="01" className="py-6 sm:py-12 flex justify-center">
          <TeamMemberCard
            position="left"
            firstName="Saswat"
            lastName="Mohanty"
            jobPosition="AI/ML Developer · Agentic AI · Web"
            imageUrl="/profile.jpg"
            description="B.Tech CSE (2024–2028) undergraduate at VSSUT Burla (8.47 CGPA) and AI Software Intern engineering agentic AI systems, deep learning vision pipelines, and full-stack web architectures."
            ctaHref="/contact"
            isNight={isNight || isEngulfed}
            className="my-4 sm:my-8"
          />
        </section>

        {/* =========================================================================
            SECTION 02: THE ARCHITECTURAL MANIFESTO (True 1 : 1.618 Golden Split)
            ========================================================================= */}
        <section data-chapter="02" className="manifesto-section mt-24 py-8">
          <div className={`arch-rule h-px w-full ${isNight || isEngulfed ? "bg-white/[0.1]" : "bg-black/[0.1]"} mb-16`} />

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.618fr] gap-12 lg:gap-16 items-start">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                  02 / PHILOSOPHY
                </span>
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#a6864a]">
                  1 : 1.618
                </span>
              </div>

              <div className="overflow-hidden">
                <h2 className={`heading-reveal font-['Clash_Display',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] ${
                  isNight || isEngulfed ? "text-white" : "text-neutral-900"
                }`}>
                  Engineering Intelligence That Acts & Explains.
                </h2>
              </div>

              <InteractiveMetatronBlueprint isNight={isNight || isEngulfed} />
            </div>

            <div className={`manifesto-copy flex flex-col gap-8 font-light leading-relaxed text-lg sm:text-xl lg:text-[1.35rem] transition-colors duration-500 ${
              isNight || isEngulfed ? "text-neutral-100" : "text-neutral-900"
            }`}>
              <ScrubParagraph
                text="Modern software is shifting from static interfaces to reasoning systems. My work bridges deep learning research and production engineering—uniting agentic LLM workflows, computer vision telemetry, and full-stack APIs into resilient applications."
                isNight={isNight || isEngulfed}
              />

              <ScrubParagraph
                text="From multimodal proctoring engines and autonomous MCP debugging agents to 0.96+ AUROC medical ensembles, every system is built with algorithmic rigor, observability, and practical human utility."
                isNight={isNight || isEngulfed}
              />

              <div className={`arch-rule h-px w-full ${isNight || isEngulfed ? "bg-white/[0.08]" : "bg-black/[0.08]"} mt-4`} />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-3">
                <div>
                  <span
                    data-target="5"
                    data-suffix="+"
                    data-pad="true"
                    className={`metric-value font-['Clash_Display',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-bold block tabular-nums ${
                      isNight || isEngulfed ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    05+
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-2 block">
                    Flagship AI Systems
                  </span>
                </div>
                <div>
                  <span
                    data-target="7.5"
                    data-decimals="1"
                    data-suffix=""
                    data-pad="false"
                    className={`metric-value font-['Clash_Display',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-bold block tabular-nums ${
                      isNight || isEngulfed ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    7.5
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-2 block">
                    Months of Experience
                  </span>
                </div>
                <div>
                  <span
                    data-target="2028"
                    data-suffix=""
                    data-pad="false"
                    className={`metric-value font-['Clash_Display',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-bold block tabular-nums ${
                      isNight || isEngulfed ? "text-white" : "text-neutral-900"
                    }`}
                  >
                    2028
                  </span>
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-2 block">
                    Passing Year
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 03: CAPABILITIES — 4 LIVE MATHEMATICAL CHAMBERS
            ========================================================================= */}
        <section data-chapter="03" className="mt-32">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 block mb-2">
                03 / CAPABILITIES
              </span>
              <div className="overflow-hidden">
                <h2 className={`heading-reveal font-['Clash_Display',sans-serif] text-3xl sm:text-4xl font-semibold tracking-tight ${
                  isNight || isEngulfed ? "text-white" : "text-neutral-900"
                }`}>
                  Core AI & Full-Stack Pillars
                </h2>
              </div>
            </div>
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              AGENTIC AI · DEEP LEARNING · FULL-STACK
            </p>
          </div>

          <div className="disciplines-grid grid grid-cols-1 md:grid-cols-2 gap-6">
            {DISCIPLINES.map((item, idx) => (
              <div
                key={item.number}
                onMouseMove={handleCardSpotlight}
                onMouseEnter={() => {
                  setHoveredDiscipline(idx);
                  try {
                    const variantByDiagram = {
                      spatial: "interstellar",
                      kinetic: "celestial",
                      acoustics: "aurora",
                      systems: "kalimba",
                    };
                    cozyAudio.playChimeVariant?.(variantByDiagram[item.diagram] || "celestial", {
                      index: idx,
                      intensity: 0.72,
                    });
                  } catch {}
                }}
                onMouseLeave={() => setHoveredDiscipline(null)}
                className={`discipline-card group relative overflow-hidden rounded-3xl border backdrop-blur-sm p-7 sm:p-9 transition-all duration-500 flex flex-col justify-between ${
                  isNight || isEngulfed
                    ? "bg-[#090f24]/85 border-slate-800/80 hover:bg-[#0c1433] hover:border-amber-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
                    : "bg-[#faf9f6]/90 border-neutral-200/90 hover:bg-white hover:border-[#a6864a]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.06)]"
                }`}
              >
                {/* Warm studio sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: isNight || isEngulfed
                      ? "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(99, 102, 241, 0.12), transparent 65%)"
                      : "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(237, 229, 216, 0.45), transparent 65%)",
                  }}
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs font-mono text-[#a6864a] tracking-[0.25em]">
                        {item.number} / 04
                      </span>
                      <span className="size-1.5 rounded-full bg-neutral-300 group-hover:bg-[#a6864a] transition-colors" />
                    </div>

                    {/* Strictly Contained Live Equation Chamber */}
                    <div className={`relative h-44 w-full rounded-2xl border mb-6 overflow-hidden ${
                      isNight || isEngulfed ? "bg-[#060a17]/95 border-slate-800" : "bg-white/90 border-black/[0.06]"
                    }`}>
                      <DisciplineChamber type={item.diagram} hovered={hoveredDiscipline === idx} />
                    </div>

                    <h3 className={`font-['Clash_Display',sans-serif] text-xl sm:text-2xl font-medium tracking-tight mb-3 ${
                      isNight || isEngulfed ? "text-white" : "text-neutral-900"
                    }`}>
                      {item.title}
                    </h3>

                    <p className={`text-sm leading-relaxed font-light mb-6 ${
                      isNight || isEngulfed ? "text-neutral-300" : "text-neutral-600"
                    }`}>
                      {item.description}
                    </p>
                  </div>

                  <div className={`flex flex-wrap gap-2 pt-4 border-t ${
                    isNight || isEngulfed ? "border-slate-800" : "border-black/[0.06]"
                  }`}>
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors ${
                          isNight || isEngulfed
                            ? "bg-slate-900/90 border border-slate-700/80 text-neutral-300 group-hover:border-slate-500 group-hover:text-white"
                            : "bg-white border border-neutral-200/90 text-neutral-600 group-hover:border-neutral-900/25 group-hover:text-neutral-900"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            SECTION 04: CHRONOLOGY WITH VESICA PISCIS EYES & DIRECTIONAL CURTAINS
            ========================================================================= */}
        <section data-chapter="04" className="relative mt-32 mb-10">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-neutral-400 block mb-2">
              04 / TRAJECTORY
            </span>
            <div className="overflow-hidden">
              <h2 className={`heading-reveal font-['Clash_Display',sans-serif] text-3xl sm:text-4xl font-semibold tracking-tight ${
                isNight || isEngulfed ? "text-white" : "text-neutral-900"
              }`}>
                Experience & Education
              </h2>
            </div>
          </div>

          <div className="chrono-list relative md:pl-12">
            {/* Clean HTML Plumb Spine (Zero SVG aspect-ratio distortion) */}
            <div
              aria-hidden="true"
              className={`hidden md:block absolute left-3 top-0 bottom-0 w-px ${
                isNight || isEngulfed ? "bg-white/[0.08]" : "bg-black/[0.08]"
              } pointer-events-none`}
            >
              <div
                ref={spineFillRef}
                className="absolute inset-0 bg-[#a6864a] origin-top scale-y-0 will-change-transform"
              />
              <span
                ref={spineNodeRef}
                className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 size-3 rounded-full border border-[#a6864a] ${
                  isNight || isEngulfed ? "bg-[#090f24]" : "bg-white"
                } shadow-[0_0_0_5px_rgba(166,134,74,0.14)]`}
              />
            </div>

            <div className={`flex flex-col divide-y border-y ${
              isNight || isEngulfed ? "divide-slate-800/80 border-slate-800/80" : "divide-black/[0.08] border-black/[0.08]"
            }`}>
              {CHRONOLOGY.map((entry, index) => {
                const isCurtainOpen = activeChronoIdx === index;
                return (
                <div
                  key={index}
                  onMouseEnter={(e) => {
                    setActiveChronoIdx(index);
                    handleRowEnter(e);
                    try {
                      cozyAudio.playHover?.(index + 3);
                    } catch {}
                  }}
                  onMouseLeave={(e) => {
                    setActiveChronoIdx((prev) => (prev === index ? null : prev));
                    handleRowLeave(e);
                  }}
                  onClick={(e) => {
                    if (isCurtainOpen) {
                      setActiveChronoIdx(null);
                      handleRowLeave(e);
                      try {
                        cozyAudio.playSoftDismiss?.();
                      } catch {}
                    } else {
                      setActiveChronoIdx(index);
                      handleRowEnter(e);
                      try {
                        cozyAudio.playKalimbaPluck?.(index, 0.78);
                      } catch {}
                    }
                  }}
                  className="chrono-row group relative overflow-hidden py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start px-5 rounded-xl cursor-pointer"
                >
                  {/* Direction-Aware Obsidian Curtain */}
                  <div
                    aria-hidden="true"
                    className="chrono-curtain pointer-events-none absolute inset-0 bg-neutral-900 translate-y-[-101%] will-change-transform z-0"
                  />

                  {/* Vesica Piscis Eye anchored cleanly on spine */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 14"
                    className="chrono-vesica-eye hidden md:block absolute -left-[46px] top-11 w-6 h-3.5 z-10 overflow-hidden"
                  >
                    <path
                      d="M 2 7 Q 12 1 22 7 Q 12 13 2 7 Z"
                      fill={isNight || isEngulfed ? "#090f24" : "#ffffff"}
                      stroke="#a6864a"
                      strokeWidth="1.2"
                    />
                    <circle cx="12" cy="7" r="2.2" fill={isNight || isEngulfed ? "#fbbf24" : "#171717"} />
                  </svg>

                  <div className="chrono-col relative z-10 md:col-span-3">
                    <span className={`text-xs font-mono tracking-wider uppercase transition-colors duration-300 ${
                      isCurtainOpen
                        ? "text-[#e5cca0]"
                        : isNight || isEngulfed
                          ? "text-neutral-400 group-hover:text-[#e5cca0]"
                          : "text-neutral-500 group-hover:text-[#e5cca0]"
                    }`}>
                      {entry.period}
                    </span>
                    <div className={`text-xs font-mono mt-1 transition-colors duration-300 ${
                      isCurtainOpen
                        ? "text-neutral-300"
                        : isNight || isEngulfed
                          ? "text-neutral-400 group-hover:text-neutral-300"
                          : "text-neutral-500 group-hover:text-neutral-300"
                    }`}>
                      {entry.location}
                    </div>
                  </div>

                  <div className="chrono-col relative z-10 md:col-span-4">
                    <h4 className={`font-['Clash_Display',sans-serif] text-lg sm:text-xl font-semibold transition-all duration-300 group-hover:translate-x-1.5 ${
                      isCurtainOpen
                        ? "text-white translate-x-1.5"
                        : isNight || isEngulfed
                          ? "text-white"
                          : "text-neutral-900 group-hover:text-white"
                    }`}>
                      {entry.role}
                    </h4>
                    <span className={`text-xs font-mono mt-0.5 block transition-all duration-300 group-hover:translate-x-1.5 ${
                      isCurtainOpen
                        ? "text-neutral-200 translate-x-1.5"
                        : isNight || isEngulfed
                          ? "text-neutral-300 group-hover:text-neutral-200"
                          : "text-neutral-600 group-hover:text-neutral-200"
                    }`}>
                      {entry.studio}
                    </span>
                  </div>

                  <div className={`chrono-col relative z-10 md:col-span-5 text-sm font-light leading-relaxed transition-colors duration-300 ${
                    isCurtainOpen
                      ? "text-neutral-200"
                      : isNight || isEngulfed
                        ? "text-neutral-300 group-hover:text-neutral-200"
                        : "text-neutral-700 group-hover:text-neutral-200"
                  }`}>
                    {entry.highlight}
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          SECTION 05: BULLETPROOF FULL-SCREEN ENGULF SANCTUARY
          Zero empty runway underneath — impossible for a white screen to appear.
          As you scroll into Section 05, the framed obsidian card swells past all
          4 viewport edges to engulf 100vw × 100vh in obsidian and antique gold.
          ========================================================================= */}
      <section
        ref={engulfSectionRef}
        data-chapter="05"
        className="relative z-20 w-full min-h-screen"
      >
        <div
          ref={engulfVesselRef}
          style={{ clipPath: "inset(36px 5vw 36px 5vw round 32px)" }}
          className="relative w-full min-h-screen bg-[#09090b] text-white overflow-hidden will-change-[clip-path]"
        >
          {/* Cursor-following warm champagne glow */}
          <div
            ref={engulfGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-[560px] h-[560px] rounded-full bg-[#e5cca0]/[0.08] blur-[110px] will-change-transform"
          />

          {/* Subtle celestial dot lattice */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

          {/* 144-Node Golden-Angle Phyllotaxis + 13-Eye Ophanim Sanctuary Halo */}
          <div
            ref={engulfHaloRef}
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] lg:w-[700px] lg:h-[700px] will-change-transform overflow-hidden"
          >
            <EngulfedAngelicSanctuarySVG shockRef={engulfShockRef} />
          </div>

          {/* Inner Sanctuary Content + Integrated Studio Footer */}
          <div
            ref={engulfInnerRef}
            className="relative z-10 min-h-screen min-h-[100dvh] max-w-7xl mx-auto px-5 sm:px-14 lg:px-16 pt-24 sm:pt-28 pb-10 flex flex-col justify-between gap-12 will-change-transform"
          >
            {/* Top Sanctuary Telemetry */}
            <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.28em] text-neutral-500 uppercase">
              <span>05 / INITIATE DIALOGUE</span>
              <span className="hidden sm:inline text-[#e5cca0]/75">
                137.508° · AUREA SECTIO
              </span>
            </div>

            {/* Center Focal Content */}
            <div className="max-w-3xl my-auto">
              <div className="overflow-hidden mb-6">
                <h2 className="heading-reveal font-['Clash_Display',sans-serif] text-3xl sm:text-5xl lg:text-[3.5rem] font-light tracking-tight leading-[1.08] text-white">
                  Building an ambitious AI product, agentic workflow, or full-stack system?
                </h2>
              </div>

              <p className="text-sm sm:text-base lg:text-lg font-light text-neutral-300 leading-relaxed mb-10 max-w-xl">
                Open to AI/ML engineering roles, agentic system architecture,
                and full-stack product collaborations across 2026.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <div ref={engulfCtaRef} className="inline-block will-change-transform">
                  <Link
                    href="/contact"
                    className="group relative inline-flex items-center gap-2.5 overflow-hidden px-7 py-3.5 rounded-full bg-white text-neutral-950 font-medium text-sm transition-all duration-300 hover:bg-[#f7f2eb] active:scale-95 shadow-[0_0_40px_rgba(229,204,160,0.22)] no-underline"
                    onClick={() => {
                      try {
                        cozyAudio.playSnap?.(3, 1);
                      } catch {}
                    }}
                    onMouseEnter={() => {
                      try {
                        cozyAudio.playHover?.(6);
                      } catch {}
                    }}
                  >
                    <span>Initiate Collaboration</span>
                    <span className="relative flex size-4 items-center justify-center overflow-hidden">
                      <ArrowRight className="absolute size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5" />
                      <ArrowRight className="absolute size-4 -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                    </span>
                  </Link>
                </div>

                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-neutral-700 text-neutral-200 hover:text-white hover:border-[#e5cca0]/60 transition-colors text-sm font-mono no-underline"
                  onClick={() => cozyAudio.playSnap(4, 1)}
                >
                  <span>Browse Selected Works (05)</span>
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <a
                  href="https://github.com/SazWhatician"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                >
                  <span>GitHub @SazWhatician</span>
                  <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>

            {/* Integrated Minimal Studio Footer inside Engulfed Chamber */}
            <footer className="pt-6 border-t border-white/[0.1] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-neutral-400 gap-4">
              <div>© 2026 SASWAT KUMAR MOHANTY. ALL RIGHTS RESERVED.</div>
              <div className="flex items-center gap-6">
                <span>AI/ML · AGENTIC AI · FULL-STACK</span>
                <span>BHUBANESWAR, ODISHA, INDIA</span>
              </div>
            </footer>
          </div>
        </div>
      </section>
    </div>
  );
}