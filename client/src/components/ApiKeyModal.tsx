import { useState } from "react";
import { X, Key, Eye, EyeOff, ExternalLink, ShieldCheck, AlertTriangle } from "lucide-react";

interface ApiKeyModalProps {
  existingKey: string;
  onSave: (key: string) => void;
  onClose: () => void;
}

export function ApiKeyModal({ existingKey, onSave, onClose }: ApiKeyModalProps) {
  const [value, setValue] = useState(existingKey);
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState("");

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setError("Please enter your Gemini API key.");
      return;
    }
    if (!trimmed.startsWith("AIza")) {
      setError("This doesn't look like a valid Gemini API key (should start with AIza...).");
      return;
    }
    onSave(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(5,8,16,0.85)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6 fade-in"
        style={{
          background: "var(--surface-2)",
          border: "1px solid rgba(0,212,255,0.25)",
          boxShadow: "0 0 60px rgba(0,212,255,0.12), 0 24px 48px rgba(0,0,0,0.7)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.3)" }}
            >
              <Key size={16} style={{ color: "#00d4ff" }} />
            </div>
            <div>
              <div className="text-sm font-display font-700 text-[var(--text-primary)]">
                Gemini API Key
              </div>
              <div className="text-xs text-[var(--text-faint)]">Required for Live AI mode</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-faint)] hover:text-[var(--text-muted)] hover:bg-[var(--surface-4)] transition-all"
          >
            <X size={14} />
          </button>
        </div>

        {/* Input */}
        <div className="relative mb-3">
          <input
            type={showKey ? "text" : "password"}
            value={value}
            onChange={(e) => { setValue(e.target.value); setError(""); }}
            onKeyDown={handleKeyDown}
            placeholder="AIzaSy..."
            autoFocus
            className="w-full px-4 py-3 pr-12 rounded-xl text-sm font-mono text-[var(--text-primary)] placeholder-[var(--text-faint)] outline-none transition-all"
            style={{
              background: "var(--surface-4)",
              border: error
                ? "1px solid rgba(255,60,60,0.5)"
                : "1px solid rgba(0,212,255,0.2)",
              boxShadow: error ? "none" : "0 0 0 0 transparent",
            }}
            onFocus={(e) => {
              e.currentTarget.style.border = "1px solid rgba(0,212,255,0.5)";
              e.currentTarget.style.boxShadow = "0 0 16px rgba(0,212,255,0.1)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.border = error
                ? "1px solid rgba(255,60,60,0.5)"
                : "1px solid rgba(0,212,255,0.2)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          <button
            onClick={() => setShowKey((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] hover:text-[var(--text-muted)] transition-colors"
          >
            {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={12} className="text-red-400 flex-shrink-0" />
            <p className="text-xs text-red-400">{error}</p>
          </div>
        )}

        {/* Security note */}
        <div
          className="flex items-start gap-2 p-3 rounded-lg mb-5"
          style={{ background: "rgba(57,255,20,0.05)", border: "1px solid rgba(57,255,20,0.1)" }}
        >
          <ShieldCheck size={13} className="flex-shrink-0 mt-0.5 text-[#39ff14]" />
          <p className="text-xs text-[var(--text-faint)] leading-relaxed">
            Your key is stored locally in your browser only — never sent to any server.
            Calls go directly to Google's Gemini API from your browser.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={handleSave}
            className="flex-1 btn-primary py-2.5 text-sm font-display font-700"
          >
            Enable Live AI Mode
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            style={{ background: "var(--surface-4)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            Cancel
          </button>
        </div>

        {/* Get API key link */}
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-mono transition-colors"
          style={{ color: "var(--text-faint)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#00d4ff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-faint)")}
        >
          <ExternalLink size={11} />
          Get a free API key at aistudio.google.com
        </a>
      </div>
    </div>
  );
}
