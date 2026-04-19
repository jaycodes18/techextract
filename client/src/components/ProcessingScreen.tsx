import { useEffect, useState } from "react";
import { Brain, Cpu, CircuitBoard, Scan, DollarSign, GitBranch } from "lucide-react";

const THINKING_STEPS = [
  { icon: Scan, label: "Scanning image pixels...", color: "#00d4ff" },
  { icon: CircuitBoard, label: "Identifying circuit components...", color: "#39ff14" },
  { icon: Cpu, label: "Cross-referencing market values...", color: "#00d4ff" },
  { icon: DollarSign, label: "Calculating salvage economics...", color: "#39ff14" },
  { icon: GitBranch, label: "Weighing repair vs. recycle...", color: "#ff9a3c" },
  { icon: Brain, label: "Reaching autonomous decision...", color: "#a855f7" },
];

interface ProcessingScreenProps {
  imagePreview: string;
  mode: "demo" | "live";
}

export function ProcessingScreen({ imagePreview, mode }: ProcessingScreenProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCompletedSteps((prev) => {
        if (prev.length < THINKING_STEPS.length - 1) {
          return [...prev, prev.length];
        }
        return prev;
      });
      setActiveStep((prev) =>
        prev < THINKING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 1100);
    return () => clearInterval(interval);
  }, []);

  const progressPercent = Math.round(
    ((completedSteps.length) / THINKING_STEPS.length) * 100
  );

  return (
    <div className="w-full max-w-3xl mx-auto fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Image being analyzed */}
        <div className="card-tech p-4 relative overflow-hidden">
          <div className="text-xs font-mono text-[var(--text-faint)] tracking-widest uppercase mb-3">
            Target Device
          </div>
          <div className="relative rounded-lg overflow-hidden bg-[var(--surface-3)]">
            <img
              src={imagePreview}
              alt="Device under analysis"
              className="w-full object-cover"
              style={{ maxHeight: "240px" }}
            />
            {/* Active scan line */}
            <div
              className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#39ff14] to-transparent opacity-70"
              style={{
                animation: "scanLine 1.8s ease-in-out infinite",
                top: "0",
              }}
            />
            {/* Overlay grid */}
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
            {/* Corner brackets */}
            {["top-2 left-2 border-l-2 border-t-2", "top-2 right-2 border-r-2 border-t-2",
              "bottom-2 left-2 border-l-2 border-b-2", "bottom-2 right-2 border-r-2 border-b-2"].map((cls, i) => (
              <div key={i} className={`absolute w-5 h-5 ${cls} border-[#39ff14] opacity-80`} />
            ))}
          </div>

          <style>{`
            @keyframes scanLine {
              0% { top: 0%; opacity: 0; }
              10% { opacity: 0.8; }
              90% { opacity: 0.8; }
              100% { top: 100%; opacity: 0; }
            }
          `}</style>

          {/* Status badge */}
          <div className="mt-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#39ff14] pulse-dot" />
            <span className="text-xs font-mono text-[#39ff14]">AGENT ACTIVE</span>
          </div>
        </div>

        {/* Right: Step-by-step thinking */}
        <div className="card-tech p-5">
          <div className="flex items-center gap-2 mb-4">
            <Brain size={16} className="text-[#a855f7]" />
            <span className="text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase">
              Agent Reasoning
            </span>
          </div>

          <div className="space-y-3">
            {THINKING_STEPS.map((step, i) => {
              const isCompleted = completedSteps.includes(i);
              const isActive = activeStep === i;
              const Icon = step.icon;

              return (
                <div
                  key={i}
                  data-testid={`step-${i}`}
                  className={`flex items-center gap-3 transition-all duration-300 ${
                    isCompleted ? "opacity-50" : isActive ? "opacity-100" : "opacity-25"
                  }`}
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{
                      background: isActive || isCompleted
                        ? `${step.color}18`
                        : "var(--surface-3)",
                      border: `1px solid ${isActive || isCompleted ? step.color + "40" : "rgba(255,255,255,0.05)"}`,
                    }}
                  >
                    <Icon
                      size={13}
                      style={{ color: isActive || isCompleted ? step.color : "var(--text-faint)" }}
                    />
                  </div>
                  <span
                    className="text-xs font-mono leading-tight"
                    style={{ color: isActive ? step.color : "var(--text-muted)" }}
                  >
                    {step.label}
                    {isActive && (
                      <span className="inline-flex gap-0.5 ml-1">
                        {[0,1,2].map((d) => (
                          <span
                            key={d}
                            className="inline-block w-1 h-1 rounded-full bg-current"
                            style={{ animation: `pulseDot 0.8s ${d * 0.2}s ease-in-out infinite` }}
                          />
                        ))}
                      </span>
                    )}
                    {isCompleted && (
                      <span className="ml-1 text-[#39ff14]">✓</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-6 card-tech p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-display font-700 text-[var(--text-primary)]">
            TechExtract Agent is thinking...
          </span>
          <span className="text-xs font-mono text-[#39ff14]">{progressPercent}%</span>
        </div>
        <div className="h-1.5 bg-[var(--surface-4)] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${progressPercent}%`,
              background: "linear-gradient(90deg, #39ff14, #00d4ff)",
              boxShadow: "0 0 8px rgba(57, 255, 20, 0.6)",
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-3 text-xs font-mono text-[var(--text-faint)]">
          <span>{mode === "live" ? "Gemini 2.0 Flash" : "Demo Mode"}</span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] pulse-dot" />
            Processing
          </span>
        </div>
      </div>
    </div>
  );
}
