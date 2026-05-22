import { useEffect, useRef, useState } from "react";

/* ── Dot-grid canvas background ─────────────────────────────────────────── */
function DotGrid() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      const gap = 28;
      for (let x = 0; x <= W; x += gap)
        for (let y = 0; y <= H; y += gap) {
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,255,255,0.11)";
          ctx.fill();
        }
    };
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);
  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

/* ── Animated particle along an L-shaped path ───────────────────────────── */
function Particle({ x1, y1, x2, y2, delay, duration, color }) {
  const [t, setT] = useState(0);
  const raf = useRef();
  const s = useRef(null);

  useEffect(() => {
    const tick = (ts) => {
      if (!s.current) s.current = ts;
      setT(((ts - s.current + delay) % duration) / duration);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [delay, duration]);

  let px, py;
  if (t < 0.5) {
    px = x1 + (x2 - x1) * (t / 0.5);
    py = y1;
  } else {
    px = x2;
    py = y1 + (y2 - y1) * ((t - 0.5) / 0.5);
  }
  const op = t < 0.04 || t > 0.93 ? 0 : 0.9;
  return (
    <circle
      cx={px}
      cy={py}
      r="2.2"
      fill={color}
      opacity={op}
      style={{ filter: `drop-shadow(0 0 4px ${color})` }}
    />
  );
}

/* ── Architecture Node Grid ──────────────────────────────────── */
const NODES = [
  { id: "db", icon: "[DB]", label: "Database", top: "14%", left: "15%" },
  { id: "automation", icon: "⚙⇄⚙", label: "Automation", top: "12%", left: "38%" },
  { id: "dashboard", icon: "📊", label: "Dashboard", top: "12%", left: "62%" },
  { id: "webhook", icon: "⎋", label: "Webhook", top: "14%", left: "85%" },
  { id: "agentic", icon: "🤖", label: "Agentic Tool", top: "50%", left: "12%" },
  { id: "chatbot", icon: "💬", label: "Chatbot", top: "50%", left: "88%" },
  { id: "openai", icon: "✦", label: "OpenAI", top: "84%", left: "15%" },
  { id: "iteration", icon: "↺", label: "Iteration", top: "86%", left: "34%" },
  { id: "tracing", icon: "⊞", label: "Tracing", top: "86%", left: "52%" },
  { id: "vercel", icon: "▲", label: "Vercel Deploy", top: "84%", left: "70%" },
  { id: "ide", icon: ">_", label: "IDE Link", top: "84%", left: "86%" },
];

export default function AIArchitectureGraph() {
  const rightRef = useRef();
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const el = rightRef.current;
    if (!el) return;
    const ob = new ResizeObserver(() => {
      setDim({ w: el.offsetWidth, h: el.offsetHeight });
    });
    ob.observe(el);
    setDim({ w: el.offsetWidth, h: el.offsetHeight });
    return () => ob.disconnect();
  }, []);

  const cx = dim.w * 0.5;
  const cy = dim.h * 0.5;

  const pxPos = (top, left) => ({
    nx: (dim.w * parseFloat(left)) / 100,
    ny: (dim.h * parseFloat(top)) / 100,
  });

  const primaryBlue = "#3b82f6";
  const hoverPrimary = "#60a5fa";
  
  const graphOrange = "#3b82f6"; 
  const dataPoints = [
    { x: 5,  y: 68, h: 36 },
    { x: 20, y: 76, h: 26 },
    { x: 35, y: 56, h: 48 },
    { x: 50, y: 44, h: 60 },
    { x: 65, y: 64, h: 40 },
    { x: 80, y: 30, h: 74 },
    { x: 95, y: 15, h: 88 }
  ];

  return (
    <section className="px-4 max-w-7xl mx-auto w-full animate-slide-up my-16">
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* ── LEFT: PERFORMANCE GRAPH WITH PERFECT CIRCLES ────────────────── */}
        <div className="flex-1 glass-panel p-6 bg-[#09090b] border border-[#1e1e22] rounded-2xl flex flex-col justify-between font-mono">
          <div>
            {/* Header Style */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-gray-400 font-semibold text-xs uppercase tracking-widest">
                  Telemetry Engine
                </h3>
                <p className="text-[10px] text-gray-500 mt-0.5">CONCURRENT_STREAMS // ACTIVE</p>
              </div>
              <div className="flex gap-2 items-center text-[10px]">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-gray-400 font-bold">SYSTEM_NOMINAL</span>
              </div>
            </div>

            {/* Architecture Metadata Fields */}
            <div className="grid grid-cols-2 gap-2 mb-6 text-[11px] border-b border-[#18181b] pb-4">
              <div className="bg-[#121214] p-2 rounded border border-[#1c1c1f]">
                <span className="text-gray-500 block text-[9px]">TARGET_CLUSTER</span>
                <span className="text-gray-300 font-semibold">us-east-aws-prod</span>
              </div>
              <div className="bg-[#121214] p-2 rounded border border-[#1c1c1f]">
                <span className="text-gray-500 block text-[9px]">ROUTING_MODE</span>
                <span className="text-gray-300 font-semibold">Asynchronous L-Path</span>
              </div>
            </div>
          </div>

          {/* Graph Workspace Container */}
          <div className="relative h-48 w-full border-b border-l border-[#222] overflow-hidden flex items-end">
            
            {/* Fine-dashed horizontal grid layout lines */}
            {[20, 40, 60, 80].map((pct) => (
              <div
                key={pct}
                className="absolute left-0 right-0 border-t border-[#222226] border-dashed"
                style={{ top: `${pct}%`, strokeDasharray: "4,4" }}
              />
            ))}
            
            {/* Fine-dashed vertical grid layout lines */}
            {dataPoints.map((pt, idx) => (
              <div
                key={idx}
                className="absolute top-0 bottom-0 border-l border-[#222226] border-dashed"
                style={{ left: `${pt.x}%`, strokeDasharray: "4,4" }}
              />
            ))}

            {/* Background Column Gradient Bar Graphs */}
            <div className="absolute inset-0 flex items-end justify-between pointer-events-none z-0 px-[1.5%]">
              {dataPoints.map((pt, i) => (
                <div
                  key={i}
                  className="w-[10%] rounded-t-sm"
                  style={{
                    height: `${pt.h}%`,
                    background: "linear-gradient(to top, rgba(255,255,255,0.06), rgba(255,255,255,0.01))",
                  }}
                />
              ))}
            </div>

            {/* Analytics SVG Trend-line */}
            <div className="absolute inset-0 z-10 pointer-events-none">
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path
                  d="M 5,68 L 20,76 L 35,56 L 50,44 L 65,64 L 80,30 L 95,15"
                  fill="none"
                  stroke={graphOrange}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: `drop-shadow(0 0 4px ${graphOrange}40)` }}
                />
              </svg>
            </div>

            {/* Perfect Circle HTML Overlays (immune to parent container ratio distortions) */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              {dataPoints.map((pt, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: `${pt.x}%`,
                    top: `${pt.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#ffffff",
                    border: `2px solid ${graphOrange}`,
                    boxShadow: `0 0 6px ${graphOrange}80`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Axis Labels */}
          <div className="flex justify-between text-[#444] text-[9px] font-bold uppercase tracking-wider mt-3 px-1">
            <span>Scale Baseline</span>
            <span>Peak Demand Load</span>
          </div>

          {/* Bottom Live System Properties */}
          <div className="mt-5 pt-3 border-t border-[#18181b] flex items-center justify-between text-[10px] text-gray-500">
            <div>
              <span className="text-gray-400">P99 Latency:</span> Optimized
            </div>
            <div>
              <span className="text-gray-400">Throughput:</span> Auto-Scaling
            </div>
          </div>
        </div>

        {/* ── RIGHT: Fixed Network Graph (UNTOUCHED) ────────────────────── */}
        <div
          ref={rightRef}
          className="flex-[1.5] glass-panel bg-[#0a0a0a] border-[#222] rounded-2xl relative overflow-hidden"
          style={{ minHeight: 500 }}
        >
          <DotGrid />

          {dim.w > 0 && (
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                overflow: "visible",
                zIndex: 1,
              }}
            >
              {NODES.map((n, i) => {
                const { nx, ny } = pxPos(n.top, n.left);
                const isHovered = hovered === n.id;
                const col = isHovered ? primaryBlue : "rgba(255,255,255,0.08)";

                return (
                  <g key={n.id}>
                    <path
                      d={`M${cx},${cy} L${nx},${cy} L${nx},${ny}`}
                      fill="none"
                      stroke={col}
                      strokeWidth={isHovered ? "1.5" : "1"}
                      style={{
                        transition: "stroke 0.2s ease, stroke-width 0.2s ease",
                      }}
                    />
                    <Particle
                      x1={cx}
                      y1={cy}
                      x2={nx}
                      y2={ny}
                      delay={i * 220}
                      duration={1600 + i * 100}
                      color={isHovered ? "#ffffff" : primaryBlue}
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {NODES.map((n) => {
            const isHovered = hovered === n.id;
            return (
              <div
                key={n.id}
                onMouseEnter={() => setHovered(n.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: "absolute",
                  top: n.top,
                  left: n.left,
                  transform: "translate(-50%, -50%)",
                  zIndex: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    background: isHovered ? primaryBlue : "#111",
                    border: `1px solid ${isHovered ? hoverPrimary : "#242424"}`,
                    borderRadius: 12,
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize:
                      n.icon === "💬" || n.icon === "📊" || n.icon === "🤖"
                        ? 17
                        : 13,
                    fontWeight: 700,
                    color: "#fff",
                    fontFamily: "'SF Mono','Fira Code','Consolas',monospace",
                    transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                    boxShadow: isHovered
                      ? `0 0 25px ${primaryBlue}73`
                      : "none",
                    transform: isHovered ? "scale(1.08)" : "scale(1)",
                  }}
                >
                  {n.icon}
                </div>

                {n.label && (
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 500,
                      color: isHovered ? "#ffffff" : "#666",
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      letterSpacing: "0.03em",
                      whiteSpace: "nowrap",
                      marginTop: 6,
                      transition: "color 0.2s ease",
                    }}
                  >
                    {n.label}
                  </div>
                )}
              </div>
            );
          })}

          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: 96,
              height: 96,
              background: "#050505",
              border: "2px solid #2a2a2a",
              borderRadius: 22,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
              boxShadow:
                "0 0 50px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.03)",
            }}
          >
            <span
              style={{
                fontSize: 30,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-0.04em",
                fontFamily: "system-ui, -apple-system, sans-serif",
                lineHeight: 0.95,
              }}
            >
              AI
            </span>
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                color: primaryBlue,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                marginTop: 5,
                fontFamily: "'SF Mono', monospace",
              }}
            >
              Core
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}