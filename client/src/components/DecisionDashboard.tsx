import {
  RotateCcw, Wrench, Package, Recycle,
  TrendingUp, AlertTriangle, ChevronRight,
  BarChart2, CheckCircle2, DollarSign, Cpu
} from "lucide-react";
import type { GeminiAnalysisResult } from "@/lib/gemini";

interface DecisionDashboardProps {
  result: GeminiAnalysisResult;
  imagePreview: string;
  onReset: () => void;
  mode: "demo" | "live";
}

const DECISION_CONFIG = {
  REPAIR: {
    icon: Wrench,
    label: "REPAIR",
    colorClass: "decision-repair",
    textColor: "#00d4ff",
    tagline: "Best value through restoration",
  },
  SALVAGE: {
    icon: Package,
    label: "SALVAGE FOR PARTS",
    colorClass: "decision-salvage",
    textColor: "#39ff14",
    tagline: "Maximum return via component resale",
  },
  RECYCLE: {
    icon: Recycle,
    label: "RECYCLE",
    colorClass: "decision-recycle",
    textColor: "#ff9a3c",
    tagline: "Responsible disposal — eco-optimized",
  },
};

function DifficultyBadge({ level }: { level: string }) {
  const cls =
    level === "Easy"
      ? "difficulty-easy"
      : level === "Medium"
      ? "difficulty-medium"
      : "difficulty-hard";
  return (
    <span className={`text-xs font-mono font-500 ${cls}`}>{level}</span>
  );
}

export function DecisionDashboard({
  result,
  imagePreview,
  onReset,
  mode,
}: DecisionDashboardProps) {
  const decision = result.decision as keyof typeof DECISION_CONFIG;
  const config = DECISION_CONFIG[decision] ?? DECISION_CONFIG.RECYCLE;
  const DecisionIcon = config.icon;

  const sortedComponents = [...result.components].sort(
    (a, b) => b.valueUSD - a.valueUSD
  );
  const maxValue = sortedComponents[0]?.valueUSD ?? 1;

  return (
    <div className="w-full max-w-5xl mx-auto slide-up">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {/* SVG Logo inline */}
          <svg
            aria-label="TechExtract logo"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
          >
            <rect x="2" y="2" width="28" height="28" rx="6" fill="#39ff14" fillOpacity="0.1" stroke="#39ff14" strokeWidth="1.5"/>
            <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="#39ff14" strokeWidth="1"/>
            <circle cx="16" cy="16" r="3" fill="#39ff14"/>
            <line x1="16" y1="2" x2="16" y2="8" stroke="#39ff14" strokeWidth="1.5"/>
            <line x1="16" y1="24" x2="16" y2="30" stroke="#39ff14" strokeWidth="1.5"/>
            <line x1="2" y1="16" x2="8" y2="16" stroke="#39ff14" strokeWidth="1.5"/>
            <line x1="24" y1="16" x2="30" y2="16" stroke="#39ff14" strokeWidth="1.5"/>
          </svg>
          <div>
            <div className="text-xs font-mono text-[var(--text-faint)] tracking-widest uppercase">Analysis Complete</div>
            <div className="text-sm font-display font-700 text-[var(--text-primary)]" data-testid="text-device">
              {result.device}
            </div>
          </div>
        </div>
        <button
          data-testid="button-reset"
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--surface-3)] border border-[rgba(255,255,255,0.06)] text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[rgba(57,255,20,0.2)] transition-all"
        >
          <RotateCcw size={13} />
          New Analysis
        </button>
      </div>

      {/* DECISION CARD — main hero */}
      <div
        data-testid="card-decision"
        className={`${config.colorClass} rounded-xl p-6 mb-6 relative overflow-hidden`}
      >
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${config.textColor}18`, border: `1.5px solid ${config.textColor}50` }}
          >
            <DecisionIcon size={26} style={{ color: config.textColor }} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: config.textColor }}>
              Agent Decision
            </div>
            <div
              className="font-display font-800 tracking-tight"
              style={{ color: config.textColor, fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
            >
              {config.label}
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1">{config.tagline}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="text-xs font-mono text-[var(--text-faint)] uppercase tracking-widest mb-1">Est. Total Value</div>
            <div
              className="font-display font-800"
              style={{ color: config.textColor, fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
              data-testid="text-total-value"
            >
              ${result.totalEstimatedValue.toFixed(2)}
            </div>
          </div>
        </div>

        {/* Reasoning */}
        <div
          className="mt-4 pt-4 relative"
          style={{ borderTop: `1px solid ${config.textColor}20` }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" style={{ color: config.textColor }} />
            <p className="text-sm text-[var(--text-muted)] leading-relaxed" data-testid="text-reasoning">
              {result.reasoning}
            </p>
          </div>
        </div>
      </div>

      {/* Two columns: Components + Image/Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Component Breakdown Table — wider column */}
        <div className="lg:col-span-3 card-tech p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#39ff14]" />
            <h2 className="text-sm font-display font-700 text-[var(--text-primary)]">Component Breakdown</h2>
            <div className="ml-auto flex items-center gap-2">
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={mode === "live"
                  ? { background: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.25)" }
                  : { background: "rgba(57,255,20,0.07)", color: "#39ff14", border: "1px solid rgba(57,255,20,0.2)" }
                }
              >
                {mode === "live" ? "Live AI" : "Demo"}
              </span>
              <span className="text-xs font-mono text-[var(--text-faint)]">{result.components.length} parts</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.04)]">
                  <th className="text-left text-xs font-mono text-[var(--text-faint)] uppercase tracking-widest pb-2 pr-4">Component</th>
                  <th className="text-right text-xs font-mono text-[var(--text-faint)] uppercase tracking-widest pb-2 pr-4">Value</th>
                  <th className="text-right text-xs font-mono text-[var(--text-faint)] uppercase tracking-widest pb-2">Difficulty</th>
                </tr>
              </thead>
              <tbody>
                {sortedComponents.map((comp, i) => {
                  const barWidth = (comp.valueUSD / maxValue) * 100;
                  return (
                    <tr
                      key={i}
                      data-testid={`row-component-${i}`}
                      className="border-b border-[rgba(255,255,255,0.03)] last:border-0"
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <Cpu size={12} className="text-[var(--text-faint)] flex-shrink-0" />
                          <div>
                            <div className="text-sm text-[var(--text-primary)] font-500">{comp.name}</div>
                            {/* Value bar */}
                            <div className="mt-1 h-0.5 rounded-full bg-[var(--surface-4)] overflow-hidden" style={{ width: "100px" }}>
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${barWidth}%`,
                                  background: i === 0 ? "#39ff14" : "#00d4ff",
                                  boxShadow: i === 0 ? "0 0 4px rgba(57,255,20,0.5)" : "0 0 4px rgba(0,212,255,0.5)",
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pr-4 text-right">
                        <span className="text-sm font-mono font-500 text-[#39ff14]" data-testid={`text-value-${i}`}>
                          ${comp.valueUSD.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <DifficultyBadge level={comp.difficultyToExtract} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-[rgba(255,255,255,0.06)]">
                  <td className="pt-3 text-xs font-mono text-[var(--text-faint)] uppercase tracking-widest">Total Est. Value</td>
                  <td className="pt-3 text-right">
                    <span className="text-base font-display font-800 text-[#39ff14]">
                      ${result.totalEstimatedValue.toFixed(2)}
                    </span>
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Right column: Device photo + Action Steps */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Device photo */}
          <div className="card-tech p-3 relative overflow-hidden">
            <div className="text-xs font-mono text-[var(--text-faint)] tracking-widest uppercase mb-2 px-1">
              Analyzed Device
            </div>
            <div className="rounded-lg overflow-hidden relative bg-[var(--surface-3)]">
              <img
                src={imagePreview}
                alt="Analyzed device"
                className="w-full object-cover"
                style={{ maxHeight: "180px" }}
              />
              {/* Verdict badge overlay */}
              <div
                className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-2 rounded-md py-1.5"
                style={{ background: `${config.textColor}22`, backdropFilter: "blur(8px)", border: `1px solid ${config.textColor}40` }}
              >
                <DecisionIcon size={12} style={{ color: config.textColor }} />
                <span className="text-xs font-mono font-700 tracking-widest" style={{ color: config.textColor }}>
                  {config.label}
                </span>
              </div>
            </div>
          </div>

          {/* Action Steps */}
          <div className="card-tech p-5 flex-1">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={14} className="text-[#00d4ff]" />
              <h2 className="text-sm font-display font-700 text-[var(--text-primary)]">Action Steps</h2>
            </div>
            <ol className="space-y-3">
              {result.nextSteps.map((step, i) => (
                <li
                  key={i}
                  data-testid={`step-action-${i}`}
                  className="flex items-start gap-3"
                >
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-mono font-700"
                    style={{
                      background: "#00d4ff18",
                      border: "1px solid rgba(0, 212, 255, 0.3)",
                      color: "#00d4ff",
                      minWidth: "1.25rem",
                    }}
                  >
                    {i + 1}
                  </div>
                  <span className="text-sm text-[var(--text-muted)] leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Bottom: Eco Impact note */}
      <div className="mt-6 card-tech p-4 flex items-center gap-3 border-[rgba(57,255,20,0.1)]">
        <CheckCircle2 size={16} className="text-[#39ff14] flex-shrink-0" />
        <div>
          <span className="text-sm font-display font-700 text-[var(--text-primary)]">Eco Impact: </span>
          <span className="text-sm text-[var(--text-muted)]">
            Every salvaged component keeps{" "}
            <span className="text-[#39ff14] font-500">hazardous materials</span> out of landfills and reduces demand
            for new resource extraction — aligned with{" "}
            <span className="text-[#00d4ff] font-500">UN SDG 12</span> (Responsible Consumption).
          </span>
        </div>
      </div>
    </div>
  );
}
