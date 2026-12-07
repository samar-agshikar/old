import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Layers3, Activity } from "lucide-react";
import { SILICON_NODES, SiliconNode } from "../data/portfolioData";
import { MaskedReveal } from "../components/MotionPrimitives";

export const TechnologySection: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<SiliconNode>(SILICON_NODES[0]);

  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="relative border-t border-white/10 py-28 md:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-12">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              05 // FIRST-PRINCIPLES COMPUTING WORKSTATION
            </p>
            <MaskedReveal>
              <h2
                id="technology-heading"
                className="text-4xl font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:text-6xl lg:text-7xl"
              >
                HOW IT WORKS.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            From GAAFET semiconductor physics and tensor compute arrays to aerospace
            control systems and software architecture—select a silicon node to inspect
            the stack.
          </p>
        </div>

        {/* Interactive Silicon Die + Technical Inspector */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Columns: Interactive Layered Silicon Die */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full rounded-[30px] border border-white/12 bg-[#080A10] p-6 sm:p-8 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
              {/* Precision Architectural PCB / Silicon Grid */}
              <svg
                viewBox="0 0 800 550"
                className="h-full w-full"
                role="img"
                aria-label="Interactive computing architecture and silicon die schematic"
              >
                <defs>
                  <pattern
                    id="siliconGrid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="rgba(255,255,255,0.045)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <linearGradient id="dieGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="rgba(37, 99, 235, 0.24)" />
                    <stop offset="50%" stopColor="rgba(56, 189, 248, 0.08)" />
                    <stop offset="100%" stopColor="rgba(124, 58, 237, 0.22)" />
                  </linearGradient>
                </defs>

                <rect width="800" height="550" fill="url(#siliconGrid)" />

                {/* Outer Substrate Package */}
                <rect
                  x="90"
                  y="55"
                  width="620"
                  height="440"
                  rx="28"
                  fill="rgba(14, 17, 26, 0.9)"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.5"
                />

                {/* Inner Silicon Interposer */}
                <rect
                  x="145"
                  y="100"
                  width="510"
                  height="350"
                  rx="20"
                  fill="url(#dieGlow)"
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="1.2"
                />

                {/* Circuit Bus Traces */}
                <g stroke="rgba(56, 189, 248, 0.24)" strokeWidth="1.5" fill="none">
                  <path d="M 208 187 L 384 187 L 384 308" />
                  <path d="M 512 154 L 512 308 L 384 308" />
                  <path d="M 384 308 L 592 374" />
                  <path d="M 384 308 L 224 385" />
                </g>

                {/* Functional Die Blocks */}
                <rect
                  x="170"
                  y="130"
                  width="165"
                  height="110"
                  rx="12"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  x="430"
                  y="125"
                  width="195"
                  height="115"
                  rx="12"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  x="315"
                  y="265"
                  width="170"
                  height="82"
                  rx="12"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  x="170"
                  y="330"
                  width="125"
                  height="95"
                  rx="12"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  x="510"
                  y="325"
                  width="120"
                  height="100"
                  rx="12"
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.12)"
                />
              </svg>

              {/* Interactive Hotspot Pins */}
              {SILICON_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    style={{
                      left: `${node.coordinates.x}%`,
                      top: `${node.coordinates.y}%`,
                    }}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3.5 py-2 text-left transition-all duration-300 ${
                      isSelected
                        ? "z-20 scale-105 bg-[#2563EB] text-white shadow-[0_0_28px_rgba(37,99,235,0.85)] border border-[#38BDF8]"
                        : "z-10 liquid-glass text-[#F5F5F7] hover:scale-105 hover:border-[#38BDF8]/60"
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap text-[11px] font-mono-tech font-medium">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? "bg-white" : "bg-[#38BDF8]"
                        }`}
                      />
                      <span className="hidden sm:inline">{node.title.split(" ")[0]}</span>
                      <span className="sm:hidden">{node.code.replace("NODE // ", "")}</span>
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#6E6E77]">
                <span>DIE TOPOLOGY // INTERACTIVE SCHEMATIC</span>
                <span className="text-[#38BDF8]">SELECT ANY HOTSPOT</span>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Technical Breakdown Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl p-7 sm:p-9 liquid-glass"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#38BDF8]">
                    <Cpu className="h-4 w-4" />
                    {selectedNode.code}
                  </span>
                  <span className="text-[11px] font-mono-tech uppercase tracking-wider text-[#A1A1AA]">
                    {selectedNode.domain}
                  </span>
                </div>

                <p className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-mono-tech uppercase tracking-[0.16em] text-[#6E6E77]">
                  <Layers3 className="h-3.5 w-3.5 text-[#38BDF8]" />
                  {selectedNode.layer}
                </p>

                <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                  {selectedNode.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#F5F5F7]/90">
                  {selectedNode.summary}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                  {selectedNode.deepDive}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 flex items-center gap-1.5 text-[10px] font-mono-tech uppercase tracking-[0.2em] text-[#38BDF8]">
                    <Activity className="h-3.5 w-3.5" />
                    <span>ARCHITECTURAL FOCUS</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-xl bg-white/[0.05] px-3 py-1.5 text-xs font-mono-tech text-[#F5F5F7] border border-white/10"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
