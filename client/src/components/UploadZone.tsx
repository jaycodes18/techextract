import { useCallback, useState, useRef } from "react";
import { UploadCloud, X, Cpu, FlaskConical, Zap, Key } from "lucide-react";

interface UploadZoneProps {
  onImageReady: (base64: string, previewUrl: string, mimeType: string, hint: string) => void;
  isLoading: boolean;
  mode: "demo" | "live";
  onRequestLiveMode: () => void;
}

const SAMPLE_DEVICES = [
  { id: "laptop",   label: "MacBook Pro",     emoji: "💻", hint: "laptop" },
  { id: "keyboard", label: "Mech Keyboard",   emoji: "⌨️",  hint: "keyboard" },
  { id: "phone",    label: "Samsung Galaxy",  emoji: "📱", hint: "phone" },
  { id: "gpu",      label: "NVIDIA RTX GPU",  emoji: "🎮", hint: "gpu" },
  { id: "monitor",  label: "Dell Monitor",    emoji: "🖥️",  hint: "monitor" },
];

const PLACEHOLDER_B64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

export function UploadZone({ onImageReady, isLoading, mode, onRequestLiveMode }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [base64, setBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState("image/jpeg");
  const [selectedHint, setSelectedHint] = useState("laptop");
  const inputRef = useRef<HTMLInputElement>(null);

  const isDemo = mode === "demo";

  const processFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    setMimeType(file.type || "image/jpeg");
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      setBase64(result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const handleAnalyze = () => {
    if (!isDemo && !base64) return; // live mode requires a real image
    const b64 = base64 ?? PLACEHOLDER_B64;
    const prev =
      preview ??
      `https://placehold.co/400x300/0d1220/39ff14?text=${encodeURIComponent(
        SAMPLE_DEVICES.find((d) => d.hint === selectedHint)?.label ?? "Device"
      )}`;
    onImageReady(b64, prev, mimeType, selectedHint);
  };

  const canAnalyze = isDemo ? true : !!base64;

  return (
    <div className="w-full max-w-3xl mx-auto fade-in">

      {/* Mode banner */}
      {isDemo ? (
        <div
          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl mb-5"
          style={{ background: "rgba(57,255,20,0.06)", border: "1px solid rgba(57,255,20,0.18)" }}
        >
          <div className="flex items-center gap-2.5">
            <FlaskConical size={14} style={{ color: "#39ff14" }} />
            <div>
              <span className="text-xs font-display font-700 text-[var(--text-primary)]">Demo Mode </span>
              <span className="text-xs text-[var(--text-faint)]">— Pre-trained AI results for 5 real-world devices. No API key needed.</span>
            </div>
          </div>
          <button
            onClick={onRequestLiveMode}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
            style={{ background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)", color: "#00d4ff" }}
          >
            <Zap size={11} />
            Try Live AI
          </button>
        </div>
      ) : (
        <div
          className="flex items-center gap-2.5 px-4 py-3 rounded-xl mb-5"
          style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.22)" }}
        >
          <Zap size={14} style={{ color: "#00d4ff" }} />
          <span className="text-xs font-display font-700" style={{ color: "#00d4ff" }}>Live AI Mode </span>
          <span className="text-xs text-[var(--text-faint)]">— Upload any photo of broken electronics for real Gemini analysis.</span>
        </div>
      )}

      {/* Demo: device picker */}
      {isDemo && (
        <div className="mb-5">
          <div className="text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase mb-3">
            Select Device Type
          </div>
          <div className="grid grid-cols-5 gap-2">
            {SAMPLE_DEVICES.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedHint(d.hint)}
                className={`py-3 px-2 rounded-xl border text-center transition-all duration-150
                  ${
                    selectedHint === d.hint
                      ? "border-[#39ff14] bg-[rgba(57,255,20,0.09)] shadow-[0_0_16px_rgba(57,255,20,0.18)]"
                      : "border-[rgba(255,255,255,0.06)] bg-[var(--surface-2)] hover:border-[rgba(57,255,20,0.3)]"
                  }`}
              >
                <div className="text-xl mb-1">{d.emoji}</div>
                <div className="text-xs font-display font-700 text-[var(--text-primary)] leading-tight">
                  {d.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Upload Zone */}
      <div
        className={`relative rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden
          ${isDragging
            ? "border-[#39ff14] bg-[rgba(57,255,20,0.06)] shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            : preview
            ? "border-[rgba(57,255,20,0.3)] bg-[var(--surface-2)] cursor-default"
            : "border-[rgba(57,255,20,0.2)] bg-[var(--surface-1)] hover:border-[rgba(57,255,20,0.4)] hover:bg-[var(--surface-2)] cursor-pointer"
          }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !preview && inputRef.current?.click()}
      >
        <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

        {preview ? (
          <div className="relative p-4">
            <div
              className="relative rounded-lg overflow-hidden bg-[var(--surface-3)]"
              style={{ maxHeight: "300px" }}
            >
              <img
                src={preview}
                alt="Uploaded device"
                className="w-full object-contain"
                style={{ maxHeight: "300px" }}
              />
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-x-0 top-0 scan-line" />
              </div>
              {[
                "absolute top-2 left-2 border-l-2 border-t-2",
                "absolute top-2 right-2 border-r-2 border-t-2",
                "absolute bottom-2 left-2 border-l-2 border-b-2",
                "absolute bottom-2 right-2 border-r-2 border-b-2",
              ].map((cls, i) => (
                <div key={i} className={`${cls} w-6 h-6 border-[#39ff14] opacity-60`} />
              ))}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPreview(null);
                setBase64(null);
              }}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-[var(--surface-4)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-[var(--text-muted)] hover:text-white transition-all"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 px-8 text-center">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{
                background: "var(--surface-3)",
                border: "1px solid rgba(57,255,20,0.2)",
              }}
            >
              <UploadCloud size={24} style={{ color: "#39ff14" }} />
            </div>
            <p className="font-display font-700 text-base text-[var(--text-primary)] mb-1">
              {isDemo ? (
                <>Drop a photo here <span className="text-[var(--text-faint)] font-400">(optional)</span></>
              ) : (
                "Drop a photo of your device"
              )}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {isDemo
                ? "Or just pick a device above and hit Analyze"
                : "JPG, PNG, WEBP — click or drag & drop"}
            </p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
        />
      </div>

      {/* Live mode: must upload image warning */}
      {!isDemo && !base64 && (
        <p className="mt-2 text-center text-xs font-mono text-[var(--text-faint)]">
          Upload a photo to enable analysis in Live AI mode
        </p>
      )}

      {/* Analyze Button */}
      <button
        onClick={handleAnalyze}
        disabled={isLoading || !canAnalyze}
        className="mt-4 w-full btn-primary py-4 text-base font-display font-700 tracking-wide disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:transform-none flex items-center justify-center gap-3"
        style={
          !isDemo
            ? { background: canAnalyze ? "#00d4ff" : undefined, color: canAnalyze ? "#050810" : undefined }
            : {}
        }
      >
        <Cpu size={18} />
        {isLoading ? "Analyzing..." : isDemo ? "Analyze E-Waste (Demo)" : "Analyze with Gemini AI"}
      </button>

      {/* Feature pills */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { icon: "🔍", label: "Component ID", sub: "Identifies every part" },
          { icon: "💰", label: "Value Calc", sub: "Real USD market rates" },
          { icon: "🤖", label: "Auto Decision", sub: "Repair / Salvage / Recycle" },
        ].map((f) => (
          <div key={f.label} className="card-tech px-3 py-3 text-center">
            <div className="text-xl mb-1">{f.icon}</div>
            <div className="text-xs font-display font-700 text-[var(--text-primary)]">{f.label}</div>
            <div className="text-xs text-[var(--text-faint)] mt-0.5 leading-tight">{f.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
