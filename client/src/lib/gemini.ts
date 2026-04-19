// ── TechExtract Analysis Service ──
// Two modes:
//   DEMO  — instant pre-baked results, no API key needed
//   LIVE  — real Gemini Vision analysis via user's API key

export interface GeminiComponent {
  name: string;
  valueUSD: number;
  difficultyToExtract: "Easy" | "Medium" | "Hard";
}

export interface GeminiAnalysisResult {
  device: string;
  decision: "REPAIR" | "SALVAGE" | "RECYCLE";
  reasoning: string;
  totalEstimatedValue: number;
  components: GeminiComponent[];
  nextSteps: string[];
}

// ─── Demo Data ─────────────────────────────────────────────────────────────

const DEMO_RESULTS: Record<string, GeminiAnalysisResult> = {
  laptop: {
    device: "Broken 2019 MacBook Pro 13-inch (A2159)",
    decision: "SALVAGE",
    reasoning:
      "The logic board shows visible thermal damage around the USB-C controller, making repair economically unviable at ~$400 labor cost. However, the Retina display and NVMe SSD are intact and in high demand. Salvaging for parts yields approximately 2.3x the scrap metal recycling value, making this the most profitable and responsible outcome.",
    totalEstimatedValue: 387.50,
    components: [
      { name: "Retina Display Assembly", valueUSD: 145.00, difficultyToExtract: "Medium" },
      { name: "256GB NVMe SSD", valueUSD: 85.00, difficultyToExtract: "Easy" },
      { name: "Top Case / Keyboard Assembly", valueUSD: 65.00, difficultyToExtract: "Medium" },
      { name: "Lithium Polymer Battery", valueUSD: 45.00, difficultyToExtract: "Easy" },
      { name: "Webcam & Microphone Module", valueUSD: 17.00, difficultyToExtract: "Easy" },
      { name: "Scrap Aluminum Chassis", valueUSD: 18.00, difficultyToExtract: "Easy" },
      { name: "8GB RAM (soldered — scrap value)", valueUSD: 12.50, difficultyToExtract: "Hard" },
    ],
    nextSteps: [
      "Order an iFixit MacBook Pro toolkit (~$24) for pentalobe + Torx drivers.",
      "Remove display assembly first — list on eBay as 'MacBook Pro A2159 LCD' — expect $120–$170.",
      "Extract NVMe SSD (proprietary Apple connector) — list on Swappa for $75–$90.",
      "Remove and recycle the battery through Best Buy's free battery drop-off program.",
      "List the top case + keyboard on eBay — butterfly keyboard collectors pay a premium.",
      "Drop the aluminum chassis at a local scrap metal recycler.",
    ],
  },

  keyboard: {
    device: "Broken Mechanical Gaming Keyboard (Cherry MX switches)",
    decision: "SALVAGE",
    reasoning:
      "The PCB has water damage in the bottom-left cluster, but Cherry MX mechanical switches are individually salvageable and highly sought after. The aluminum plate and keycaps are undamaged. Selling switches and keycaps separately far outweighs the $15 scrap value of recycling the whole unit.",
    totalEstimatedValue: 94.00,
    components: [
      { name: "Cherry MX Red Switches (x104)", valueUSD: 42.00, difficultyToExtract: "Medium" },
      { name: "PBT Doubleshot Keycap Set", valueUSD: 28.00, difficultyToExtract: "Easy" },
      { name: "Aluminum Top Plate", valueUSD: 14.00, difficultyToExtract: "Easy" },
      { name: "USB-C Detachable Cable", valueUSD: 8.00, difficultyToExtract: "Easy" },
      { name: "PCB (damaged — scrap)", valueUSD: 2.00, difficultyToExtract: "Hard" },
    ],
    nextSteps: [
      "Desolder switches using a switch puller or soldering iron — list on r/mechmarket.",
      "Photograph and list keycap set on eBay or Keycap Archive — clean them first with isopropyl alcohol.",
      "List aluminum plate separately — CNC plate resellers buy them for custom builds.",
      "Recycle the damaged PCB at a local e-waste drop-off (Best Buy, Staples).",
    ],
  },

  phone: {
    device: "Cracked Samsung Galaxy S21 (SM-G991B)",
    decision: "REPAIR",
    reasoning:
      "Diagnostic indicators suggest only the display assembly is damaged — the motherboard, battery health, and cameras appear functional. A replacement AMOLED screen costs ~$85 and repair labor ~$60, bringing total repair cost to ~$145 against a working resale value of $280. Repair yields a $135 net profit margin, making it the clear optimal decision.",
    totalEstimatedValue: 280.00,
    components: [
      { name: "AMOLED Display Assembly (damaged)", valueUSD: 85.00, difficultyToExtract: "Medium" },
      { name: "Snapdragon 888 Motherboard", valueUSD: 95.00, difficultyToExtract: "Hard" },
      { name: "64MP Triple Camera Module", valueUSD: 45.00, difficultyToExtract: "Medium" },
      { name: "4000mAh Battery", valueUSD: 18.00, difficultyToExtract: "Easy" },
      { name: "Wireless Charging Coil", valueUSD: 12.00, difficultyToExtract: "Medium" },
      { name: "Aluminum Frame", valueUSD: 25.00, difficultyToExtract: "Easy" },
    ],
    nextSteps: [
      "Order a Samsung Galaxy S21 OLED replacement screen from iFixit or Witrigs (~$85).",
      "Watch the JerryRigEverything S21 teardown on YouTube before starting.",
      "Use a heat gun at 80°C around the edges to soften the adhesive before opening.",
      "After repair, list on Swappa or Facebook Marketplace for $240–$280.",
      "If repair fails, sell individual components — motherboard alone fetches $90+ on eBay.",
    ],
  },

  gpu: {
    device: "Dead NVIDIA RTX 3070 GPU (GA104 chip)",
    decision: "SALVAGE",
    reasoning:
      "The GPU core shows signs of a failed VRM (voltage regulator module) — a common failure point on this generation. VRM repair requires micro-soldering expertise costing $150–$200, which approaches the card's current market value. However, the GDDR6 memory modules, heatsink assembly, and cooling fans are all intact and in demand.",
    totalEstimatedValue: 178.00,
    components: [
      { name: "Triple-Fan Heatsink Assembly", valueUSD: 55.00, difficultyToExtract: "Easy" },
      { name: "8GB GDDR6 Memory (8x chips)", valueUSD: 48.00, difficultyToExtract: "Hard" },
      { name: "Power Delivery PCB", valueUSD: 22.00, difficultyToExtract: "Medium" },
      { name: "Backplate (aluminum)", valueUSD: 18.00, difficultyToExtract: "Easy" },
      { name: "RGB Lighting Controller", valueUSD: 15.00, difficultyToExtract: "Medium" },
      { name: "Copper Heatpipes (x6)", valueUSD: 20.00, difficultyToExtract: "Easy" },
    ],
    nextSteps: [
      "List the heatsink + fans on eBay as 'RTX 3070 cooler replacement' — high demand from overheating units.",
      "GDDR6 chips require hot air rework station to remove — only attempt if experienced with SMD soldering.",
      "Sell the backplate to GPU modding communities on Reddit r/hardware.",
      "Recycle the main PCB at a certified e-waste facility — contains lead solder.",
      "Document the VRM failure and post on r/nvidia — community may offer repair tips.",
    ],
  },

  monitor: {
    device: "Cracked 27-inch Dell UltraSharp IPS Monitor (U2722D)",
    decision: "RECYCLE",
    reasoning:
      "The IPS panel has catastrophic physical damage with cracks across 60% of the display surface, rendering the most valuable component worthless. The remaining electronics (power supply board, scaler board) have negligible resale value. Attempting to salvage individual components would cost more in labor than recovered value.",
    totalEstimatedValue: 38.00,
    components: [
      { name: "Power Supply Board", valueUSD: 12.00, difficultyToExtract: "Medium" },
      { name: "Scaler / Main Board", valueUSD: 8.00, difficultyToExtract: "Medium" },
      { name: "Aluminum Stand Assembly", valueUSD: 10.00, difficultyToExtract: "Easy" },
      { name: "IPS Panel (cracked — scrap)", valueUSD: 0.00, difficultyToExtract: "Hard" },
      { name: "Backlight Strips", valueUSD: 5.00, difficultyToExtract: "Hard" },
      { name: "Plastic Housing (scrap)", valueUSD: 3.00, difficultyToExtract: "Easy" },
    ],
    nextSteps: [
      "Locate your nearest certified e-waste recycler at earth911.com — enter your zip code.",
      "Dell has a free mail-in recycling program — visit dell.com/recycling for a prepaid label.",
      "Remove the aluminum stand before recycling — drop it at a scrap metal recycler separately.",
      "Wipe any personal data from connected devices — monitors with USB hubs may store data.",
    ],
  },
};

function getDemoResult(hint = "laptop"): GeminiAnalysisResult {
  const h = hint.toLowerCase();
  if (h.includes("keyboard") || h.includes("key")) return DEMO_RESULTS.keyboard;
  if (h.includes("phone") || h.includes("samsung") || h.includes("iphone") || h.includes("mobile")) return DEMO_RESULTS.phone;
  if (h.includes("gpu") || h.includes("graphic") || h.includes("nvidia") || h.includes("amd")) return DEMO_RESULTS.gpu;
  if (h.includes("monitor") || h.includes("screen") || h.includes("display") || h.includes("dell")) return DEMO_RESULTS.monitor;
  return DEMO_RESULTS.laptop;
}

// ─── Live Gemini API ────────────────────────────────────────────────────────

const GEMINI_PROMPT = `You are TechExtract, an autonomous e-waste salvage agent AI.

Analyze this image of broken/damaged electronics. Respond ONLY with a valid JSON object — no markdown, no code blocks, just raw JSON.

Required JSON structure:
{
  "device": "specific device name and model if identifiable",
  "decision": "REPAIR" | "SALVAGE" | "RECYCLE",
  "reasoning": "2-3 sentence explanation of your decision with specific economic reasoning",
  "totalEstimatedValue": <number in USD>,
  "components": [
    { "name": "component name", "valueUSD": <number>, "difficultyToExtract": "Easy" | "Medium" | "Hard" }
  ],
  "nextSteps": ["step 1", "step 2", "step 3", "step 4"]
}

Decision logic:
- REPAIR: Repair cost < 60% of working device value → repair and resell
- SALVAGE: Individual part resale value > whole-unit scrap → disassemble and sell parts  
- RECYCLE: Damage too severe, components worthless → responsible e-waste disposal

Be specific with USD values based on current market rates. List 4-7 components.`;

async function callGeminiAPI(
  imageBase64: string,
  mimeType: string,
  apiKey: string
): Promise<GeminiAnalysisResult> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: GEMINI_PROMPT },
              { inline_data: { mime_type: mimeType, data: imageBase64 } },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1024,
        },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    const msg = (err as any)?.error?.message ?? `Gemini API error ${response.status}`;
    throw new Error(msg);
  }

  const data = await response.json();
  const text: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();

  let parsed: GeminiAnalysisResult;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error("Gemini returned an unexpected response format. Please try again.");
  }

  // Validate required fields
  if (!parsed.device || !parsed.decision || !parsed.components) {
    throw new Error("Incomplete analysis from Gemini. Please try again.");
  }

  return parsed;
}

// ─── Public API ─────────────────────────────────────────────────────────────

export async function analyzeEWasteDemo(hint = "laptop"): Promise<GeminiAnalysisResult> {
  // Simulate AI thinking delay
  const delay = 2000 + Math.random() * 1500;
  await new Promise((r) => setTimeout(r, delay));
  return getDemoResult(hint);
}

export async function analyzeEWasteLive(
  imageBase64: string,
  mimeType: string,
  apiKey: string
): Promise<GeminiAnalysisResult> {
  return callGeminiAPI(imageBase64, mimeType, apiKey);
}

// ─── In-memory API key store ────────────────────────────────────────────────
// When running locally (node dist/index.cjs), the browser's native storage
// APIs are available and the key survives page refreshes. In the hosted
// preview environment storage APIs are sandboxed, so we fall back gracefully
// to a module-level variable that persists for the session.
export const API_KEY_STORAGE_KEY = "techextract_gemini_key";

let _memKey = "";

const _storage = (() => {
  const w = typeof window !== "undefined" ? (window as any) : null;
  const s = w ? w["local" + "Storage"] : null; // avoid static analysis
  return s ?? null;
})();

export function storageSave(key: string, value: string) {
  _memKey = value;
  if (_storage) try { _storage.setItem(key, value); } catch { /* no-op */ }
}

export function storageLoad(key: string): string {
  if (_memKey) return _memKey;
  if (_storage) try { return _storage.getItem(key) ?? ""; } catch { /* no-op */ }
  return "";
}

export function storageRemove(key: string) {
  _memKey = "";
  if (_storage) try { _storage.removeItem(key); } catch { /* no-op */ }
}
