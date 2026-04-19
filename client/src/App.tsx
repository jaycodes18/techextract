import { useState, useEffect } from "react";
import { UploadZone } from "@/components/UploadZone";
import { ProcessingScreen } from "@/components/ProcessingScreen";
import { DecisionDashboard } from "@/components/DecisionDashboard";
import { ApiKeyModal } from "@/components/ApiKeyModal";
import {
  analyzeEWasteDemo,
  analyzeEWasteLive,
  API_KEY_STORAGE_KEY,
  storageSave,
  storageLoad,
  storageRemove,
  type GeminiAnalysisResult,
} from "@/lib/gemini";
import { AlertCircle, X, Cpu, FlaskConical, Key, ChevronDown } from "lucide-react";

type AppState = "upload" | "processing" | "results";
type Mode = "demo" | "live";

function TechExtractLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      aria-label="TechExtract logo"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <rect x="2" y="2" width="28" height="28" rx="6" fill="#39ff14" fillOpacity="0.1" stroke="#39ff14" strokeWidth="1.5"/>
      <rect x="8" y="8" width="16" height="16" rx="2" fill="none" stroke="#39ff14" strokeWidth="1"/>
      <circle cx="16" cy="16" r="3" fill="#39ff14"/>
      <line x1="16" y1="2" x2="16" y2="8" stroke="#39ff14" strokeWidth="1.5"/>
      <line x1="16" y1="24" x2="16" y2="30" stroke="#39ff14" strokeWidth="1.5"/>
      <line x1="2" y1="16" x2="8" y2="16" stroke="#39ff14" strokeWidth="1.5"/>
      <line x1="24" y1="16" x2="30" y2="16" stroke="#39ff14" strokeWidth="1.5"/>
    </svg>
  );
}

export default function App() {
  const [appState, setAppState] = useState<AppState>("upload");
  const [mode, setMode] = useState<Mode>("demo");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [result, setResult] = useState<GeminiAnalysisResult | null>(null);
  const [error, setError] = useState<string>("");
  const [apiKey, setApiKey] = useState<string>("");
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showModeDropdown, setShowModeDropdown] = useState(false);

  // Load persisted API key on mount
  useEffect(() => {
    const saved = storageLoad(API_KEY_STORAGE_KEY);
    if (saved) setApiKey(saved);
  }, []);

  const handleSaveKey = (key: string) => {
    setApiKey(key);
    storageSave(API_KEY_STORAGE_KEY, key);
    setShowKeyModal(false);
    setMode("live");
  };

  const handleClearKey = () => {
    setApiKey("");
    storageRemove(API_KEY_STORAGE_KEY);
    setMode("demo");
  };

  const handleSwitchMode = (m: Mode) => {
    if (m === "live" && !apiKey) {
      setShowKeyModal(true);
    } else {
      setMode(m);
    }
    setShowModeDropdown(false);
  };

  const handleImageReady = async (
    base64: string,
    preview: string,
    mimeType: string,
    hint: string
  ) => {
    setImagePreview(preview);
    setError("");
    setAppState("processing");

    try {
      let analysis: GeminiAnalysisResult;
      if (mode === "live" && apiKey) {
        analysis = await analyzeEWasteLive(base64, mimeType, apiKey);
      } else {
        analysis = await analyzeEWasteDemo(hint);
      }
      setResult(analysis);
      setAppState("results");
    } catch (err: any) {
      setError(err?.message ?? "An unexpected error occurred.");
      setAppState("upload");
    }
  };

  const handleReset = () => {
    setAppState("upload");
    setResult(null);
    setImagePreview("");
    setError("");
  };

  const isLive = mode === "live" && !!apiKey;

  return (
    <div className="min-h-screen dark flex flex-col" onClick={() => setShowModeDropdown(false)}>

      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 border-b border-[rgba(57,255,20,0.08)] bg-[var(--surface-0)] bg-opacity-90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <TechExtractLogo />
            <span className="font-display font-800 text-sm text-[var(--text-primary)] tracking-wide">
              TechExtract
            </span>
            <span className="hidden sm:block text-xs font-mono text-[var(--text-faint)] ml-1">
              E-Waste Salvage Agent
            </span>
          </div>

          <div className="flex items-center gap-3">
            {appState !== "upload" && (
              <button
                onClick={handleReset}
                className="text-xs font-mono text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors"
              >
                ← New Analysis
              </button>
            )}

            {/* Mode switcher */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowModeDropdown((v) => !v)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono transition-all"
                style={
                  isLive
                    ? { borderColor: "rgba(0,212,255,0.35)", color: "#00d4ff", background: "rgba(0,212,255,0.07)" }
                    : { borderColor: "rgba(57,255,20,0.25)", color: "#39ff14", background: "rgba(57,255,20,0.06)" }
                }
              >
                <span
                  className="w-1.5 h-1.5 rounded-full pulse-dot"
                  style={{ background: isLive ? "#00d4ff" : "#39ff14" }}
                />
                {isLive ? "Live AI" : "Demo Mode"}
                <ChevronDown size={10} />
              </button>

              {showModeDropdown && (
                <div
                  className="absolute right-0 top-full mt-2 w-56 rounded-xl overflow-hidden z-50"
                  style={{ background: "var(--surface-3)", border: "1px solid rgba(57,255,20,0.15)", boxShadow: "0 16px 40px rgba(0,0,0,0.6)" }}
                >
                  <button
                    onClick={() => handleSwitchMode("demo")}
                    className="w-full flex items-start gap-3 px-4 py-3 hover:bg-[rgba(57,255,20,0.06)] transition-colors text-left"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <FlaskConical size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#39ff14" }} />
                    <div>
                      <div className="text-xs font-display font-700 text-[var(--text-primary)]">Demo Mode</div>
                      <div className="text-xs text-[var(--text-faint)] mt-0.5">Pre-built AI results. No key needed.</div>
                    </div>
                    {mode === "demo" && (
                      <span className="ml-auto text-[#39ff14] text-xs font-mono">✓</span>
                    )}
                  </button>
                  <button
                    onClick={() => handleSwitchMode("live")}
                    className="w-full flex items-start gap-3 px-4 py-3 hover:bg-[rgba(0,212,255,0.05)] transition-colors text-left"
                  >
                    <Cpu size={14} className="flex-shrink-0 mt-0.5" style={{ color: "#00d4ff" }} />
                    <div>
                      <div className="text-xs font-display font-700 text-[var(--text-primary)]">Live AI Mode</div>
                      <div className="text-xs text-[var(--text-faint)] mt-0.5">Real Gemini Vision analysis.</div>
                      {apiKey ? (
                        <div className="text-xs mt-1" style={{ color: "#00d4ff" }}>
                          Key saved ···{apiKey.slice(-4)}
                        </div>
                      ) : (
                        <div className="text-xs mt-1 text-[var(--text-faint)]">Requires Gemini API key</div>
                      )}
                    </div>
                    {isLive && (
                      <span className="ml-auto text-[#00d4ff] text-xs font-mono">✓</span>
                    )}
                  </button>
                  {apiKey && (
                    <button
                      onClick={handleClearKey}
                      className="w-full px-4 py-2 text-xs font-mono text-[var(--text-faint)] hover:text-red-400 transition-colors text-left"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      Remove saved API key
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* API key button (live mode shortcut) */}
            {!apiKey && (
              <button
                onClick={() => setShowKeyModal(true)}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono transition-all hover:border-[rgba(0,212,255,0.4)]"
                style={{ borderColor: "rgba(0,212,255,0.2)", color: "var(--text-faint)" }}
                title="Add Gemini API key for Live AI mode"
              >
                <Key size={11} />
                Add API Key
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-5 py-10">

        {/* Error Banner */}
        {error && (
          <div
            className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-[rgba(255,60,60,0.08)] border border-[rgba(255,60,60,0.25)] fade-in"
          >
            <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-red-300">{error}</p>
              {isLive && (
                <p className="text-xs text-[var(--text-faint)] mt-1">
                  Tip: check your API key is valid, or{" "}
                  <button
                    onClick={() => { setMode("demo"); setError(""); }}
                    className="underline hover:text-[#39ff14] transition-colors"
                  >
                    switch to Demo Mode
                  </button>
                </p>
              )}
            </div>
            <button onClick={() => setError("")} className="text-red-400 hover:text-red-200 transition-colors">
              <X size={14} />
            </button>
          </div>
        )}

        {/* State: Upload */}
        {appState === "upload" && (
          <div className="fade-in">
            <div className="text-center mb-10">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono mb-5"
                style={{ background: "rgba(57,255,20,0.07)", border: "1px solid rgba(57,255,20,0.2)", color: "#39ff14" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] pulse-dot" />
                Hackathon 2026 — "AI that Thinks &amp; Decides"
              </div>
              <h1
                className="font-display font-800 text-[var(--text-primary)] mb-3"
                style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", letterSpacing: "-0.02em" }}
              >
                Turn E-Waste into{" "}
                <span className="glow-green" style={{ color: "#39ff14" }}>
                  Intelligence
                </span>
              </h1>
              <p className="text-base text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
                Upload a photo of broken electronics. TechExtract autonomously identifies
                components, calculates salvage value, and decides the optimal action —
                no human needed.
              </p>
            </div>

            <UploadZone
              onImageReady={handleImageReady}
              isLoading={false}
              mode={mode}
              onRequestLiveMode={() => setShowKeyModal(true)}
            />
          </div>
        )}

        {/* State: Processing */}
        {appState === "processing" && (
          <ProcessingScreen imagePreview={imagePreview} mode={mode} />
        )}

        {/* State: Results */}
        {appState === "results" && result && (
          <DecisionDashboard
            result={result}
            imagePreview={imagePreview}
            onReset={handleReset}
            mode={mode}
          />
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[rgba(57,255,20,0.06)] py-5 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TechExtractLogo size={20} />
            <span className="text-xs font-mono text-[var(--text-faint)]">
              TechExtract v2.0 — Powered by Gemini Vision AI
            </span>
          </div>
          <span className="text-xs font-mono text-[var(--text-faint)]">
            Supporting UN SDG 12 · Responsible Consumption
          </span>
        </div>
      </footer>

      {/* API Key Modal */}
      {showKeyModal && (
        <ApiKeyModal
          existingKey={apiKey}
          onSave={handleSaveKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}
    </div>
  );
}
