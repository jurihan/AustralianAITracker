import { useState } from "react";

const COMPANIES = [
  {
    id: 1,
    name: "Harrison.ai",
    sector: "HealthTech",
    stage: "Series C",
    city: "Sydney",
    description: "Medical imaging AI for radiology and pathology. Used in 1,000+ healthcare facilities across 5 continents.",
    partnershipHiring: false,
    ecosystemPlay: "Enterprise health systems, hospital networks",
    funding: "$100M+",
    founded: 2018,
  },
  {
    id: 2,
    name: "Leonardo.ai",
    sector: "Generative AI",
    stage: "Series B",
    city: "Sydney",
    description: "Generative AI platform for visual content creation. 30M+ users, enterprise product for teams.",
    partnershipHiring: true,
    ecosystemPlay: "Creative agencies, game studios, enterprise teams",
    funding: "$50M+",
    founded: 2022,
  },
  {
    id: 3,
    name: "Canva",
    sector: "Design / AI",
    stage: "Late Stage",
    city: "Sydney",
    description: "Design platform with deep AI integration across entire product suite. 170M+ users globally.",
    partnershipHiring: true,
    ecosystemPlay: "Martech, enterprise SaaS, education",
    funding: "$3.6B raised",
    founded: 2013,
  },
  {
    id: 4,
    name: "SafetyCulture",
    sector: "Operations AI",
    stage: "Series D",
    city: "Sydney",
    description: "Workplace safety and operations platform embedding AI for frontline teams. 1M+ users.",
    partnershipHiring: true,
    ecosystemPlay: "Insurance, construction, mining, logistics",
    funding: "$100M+",
    founded: 2004,
  },
  {
    id: 5,
    name: "Dovetail",
    sector: "Research AI",
    stage: "Series B",
    city: "Sydney",
    description: "AI-powered customer research platform. Helps teams turn qualitative data into insights.",
    partnershipHiring: false,
    ecosystemPlay: "Product teams, UX research, enterprise",
    funding: "$90M+",
    founded: 2017,
  },
  {
    id: 6,
    name: "Marqo",
    sector: "AI Infrastructure",
    stage: "Series A",
    city: "Melbourne",
    description: "AI-native vector search engine built by ex-Amazon engineers. Replaces traditional keyword search.",
    partnershipHiring: false,
    ecosystemPlay: "E-commerce, developer tools, enterprise search",
    funding: "$25M+",
    founded: 2021,
  },
  {
    id: 7,
    name: "Morse Micro",
    sector: "AI / IoT",
    stage: "Series C",
    city: "Sydney",
    description: "Wi-Fi HaLow chips enabling long-range, low-power IoT connectivity for smart devices.",
    partnershipHiring: false,
    ecosystemPlay: "IoT platforms, smart home, industrial",
    funding: "$130M+",
    founded: 2017,
  },
  {
    id: 8,
    name: "Heidi Health",
    sector: "HealthTech AI",
    stage: "Series A",
    city: "Melbourne",
    description: "AI medical scribe that automates clinical documentation during patient visits.",
    partnershipHiring: true,
    ecosystemPlay: "GP clinics, health systems, EHR providers",
    funding: "$20M+",
    founded: 2021,
  },
  {
    id: 9,
    name: "Reask",
    sector: "Climate AI",
    stage: "Series A",
    city: "Sydney",
    description: "Machine learning models for extreme weather prediction and climate risk for insurers and governments.",
    partnershipHiring: false,
    ecosystemPlay: "Insurance, government, financial services",
    funding: "$15M+",
    founded: 2020,
  },
  {
    id: 10,
    name: "Archistar",
    sector: "PropTech AI",
    stage: "Series B",
    city: "Sydney",
    description: "AI platform for property development feasibility, combining planning rules with site analysis.",
    partnershipHiring: true,
    ecosystemPlay: "Property developers, banks, councils",
    funding: "$30M+",
    founded: 2018,
  },
  {
    id: 11,
    name: "Buildkite",
    sector: "DevTools AI",
    stage: "Bootstrapped",
    city: "Melbourne",
    description: "Developer infrastructure for CI/CD pipelines, adding AI-powered test intelligence.",
    partnershipHiring: false,
    ecosystemPlay: "Engineering teams, cloud providers, developer tools",
    funding: "Profitable",
    founded: 2013,
  },
  {
    id: 12,
    name: "Swyft AI",
    sector: "Fintech AI",
    stage: "Seed",
    city: "Sydney",
    description: "AI-native accounts payable automation for mid-market businesses.",
    partnershipHiring: false,
    ecosystemPlay: "Accounting software, ERP systems, banks",
    funding: "$5M+",
    founded: 2022,
  },
];

const SECTORS = ["All", ...Array.from(new Set(COMPANIES.map((c) => c.sector)))];
const STAGES = ["All", "Seed", "Series A", "Series B", "Series C", "Series D", "Late Stage", "Bootstrapped"];

const StageChip = ({ stage }) => {
  const colors = {
    Seed: "#2a1f00 border-[#7a5a00] text-[#f5c842]",
    "Series A": "#0d2a1a border-[#1a6640] text-[#4ade80]",
    "Series B": "#0d1f3a border-[#1a3a7a] text-[#60a5fa]",
    "Series C": "#1a0d2a border-[#4a1a7a] text-[#c084fc]",
    "Series D": "#2a0d1a border-[#7a1a4a] text-[#f472b6]",
    "Late Stage": "#1a1a1a border-[#555] text-[#e5e5e5]",
    Bootstrapped: "#0d2a2a border-[#1a6a6a] text-[#2dd4bf]",
  };
  const cls = colors[stage] || "bg-[#1a1a1a] border-[#333] text-[#aaa]";
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs border font-mono bg-[${cls.split(" ")[0]}]`}
      style={{
        background: cls.split(" ")[0].replace("bg-", "").replace("[", "").replace("]", ""),
        borderColor: cls.split(" ")[1].replace("border-[", "").replace("]", ""),
        color: cls.split(" ")[2].replace("text-[", "").replace("]", ""),
        backgroundColor: stage === "Seed" ? "#2a1f00" : stage === "Series A" ? "#0d2a1a" : stage === "Series B" ? "#0d1f3a" : stage === "Series C" ? "#1a0d2a" : stage === "Series D" ? "#2a0d1a" : stage === "Late Stage" ? "#1a1a1a" : "#0d2a2a",
        borderColor: stage === "Seed" ? "#7a5a00" : stage === "Series A" ? "#1a6640" : stage === "Series B" ? "#1a3a7a" : stage === "Series C" ? "#4a1a7a" : stage === "Series D" ? "#7a1a4a" : stage === "Late Stage" ? "#555" : "#1a6a6a",
        color: stage === "Seed" ? "#f5c842" : stage === "Series A" ? "#4ade80" : stage === "Series B" ? "#60a5fa" : stage === "Series C" ? "#c084fc" : stage === "Series D" ? "#f472b6" : stage === "Late Stage" ? "#e5e5e5" : "#2dd4bf",
      }}>
      {stage}
    </span>
  );
};

const ScoreMeter = ({ score }) => {
  const color = score >= 75 ? "#4ade80" : score >= 50 ? "#f5c842" : "#f87171";
  return (
    <div className="flex items-center gap-3">
      <div style={{ width: 120, height: 6, background: "#1e1e1e", borderRadius: 4, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.8s ease" }} />
      </div>
      <span style={{ color, fontFamily: "monospace", fontWeight: 700, fontSize: 14 }}>{score}/100</span>
    </div>
  );
};

export default function App() {
  const [sector, setSector] = useState("All");
  const [stage, setStage] = useState("All");
  const [partnerOnly, setPartnerOnly] = useState(false);
  const [analyses, setAnalyses] = useState({});
  const [loading, setLoading] = useState({});
  const [expanded, setExpanded] = useState(null);

  const filtered = COMPANIES.filter((c) => {
    if (sector !== "All" && c.sector !== sector) return false;
    if (stage !== "All" && c.stage !== stage) return false;
    if (partnerOnly && !c.partnershipHiring) return false;
    return true;
  });

  const analyse = async (company) => {
    setLoading((l) => ({ ...l, [company.id]: true }));
    setExpanded(company.id);
    try {
      const prompt = `You are a partnerships strategist. Analyse this Australian AI-native company and produce a partnership readiness assessment.

Company: ${company.name}
Sector: ${company.sector}
Stage: ${company.stage}
Description: ${company.description}
Ecosystem play: ${company.ecosystemPlay}
Partnership hiring: ${company.partnershipHiring ? "Yes" : "No"}
Funding: ${company.funding}

Return ONLY a JSON object with exactly these fields:
{
  "score": <number 0-100>,
  "verdict": "<one of: High Priority | Worth Watching | Long Game>",
  "why": "<2 sentences: why this score>",
  "angle": "<2 sentences: the specific partnership angle to pitch>",
  "firstMove": "<1 sentence: the single best first action to take>"
}`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setAnalyses((a) => ({ ...a, [company.id]: parsed }));
    } catch (e) {
      setAnalyses((a) => ({ ...a, [company.id]: { score: 0, verdict: "Error", why: "Analysis failed. Try again.", angle: "", firstMove: "" } }));
    }
    setLoading((l) => ({ ...l, [company.id]: false }));
  };

  const verdictColor = (v) =>
    v === "High Priority" ? "#4ade80" : v === "Worth Watching" ? "#f5c842" : "#60a5fa";

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#e0e0e0", fontFamily: "'DM Mono', 'Courier New', monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@400;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .card { transition: border-color 0.2s, box-shadow 0.2s; }
        .card:hover { border-color: #333 !important; box-shadow: 0 0 0 1px #222; }
        .analyse-btn { transition: all 0.15s; }
        .analyse-btn:hover { background: #1a1a1a !important; color: #fff !important; }
        .filter-chip { transition: all 0.15s; cursor: pointer; }
        .filter-chip:hover { border-color: #555 !important; }
        .filter-chip.active { background: #fff !important; color: #000 !important; border-color: #fff !important; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a1a", padding: "32px 40px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 6 }}>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.5px" }}>
              AU AI Tracker
            </h1>
            <span style={{ fontSize: 11, color: "#444", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Partnership Intelligence
            </span>
          </div>
          <p style={{ fontSize: 13, color: "#555", margin: 0, lineHeight: 1.6 }}>
            {COMPANIES.length} Australian AI-native companies · Powered by Claude
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ padding: "20px 40px", borderBottom: "1px solid #111", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {SECTORS.map((s) => (
              <button key={s} className={`filter-chip ${sector === s ? "active" : ""}`}
                onClick={() => setSector(s)}
                style={{ padding: "4px 12px", fontSize: 11, background: sector === s ? "#fff" : "transparent", color: sector === s ? "#000" : "#555", border: "1px solid", borderColor: sector === s ? "#fff" : "#222", borderRadius: 3, cursor: "pointer", letterSpacing: "0.05em" }}>
                {s}
              </button>
            ))}
          </div>
          <div style={{ width: 1, height: 20, background: "#1a1a1a" }} />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {STAGES.map((s) => (
              <button key={s} className={`filter-chip ${stage === s ? "active" : ""}`}
                onClick={() => setStage(s)}
                style={{ padding: "4px 12px", fontSize: 11, background: stage === s ? "#fff" : "transparent", color: stage === s ? "#000" : "#555", border: "1px solid", borderColor: stage === s ? "#fff" : "#222", borderRadius: 3, cursor: "pointer", letterSpacing: "0.05em" }}>
                {s}
              </button>
            ))}
          </div>
          <div style={{ width: 1, height: 20, background: "#1a1a1a" }} />
          <button className={`filter-chip ${partnerOnly ? "active" : ""}`}
            onClick={() => setPartnerOnly(!partnerOnly)}
            style={{ padding: "4px 12px", fontSize: 11, background: partnerOnly ? "#4ade80" : "transparent", color: partnerOnly ? "#000" : "#555", border: "1px solid", borderColor: partnerOnly ? "#4ade80" : "#222", borderRadius: 3, cursor: "pointer", letterSpacing: "0.05em" }}>
            ● Hiring for Partnerships
          </button>
        </div>
      </div>

      {/* Results count */}
      <div style={{ padding: "12px 40px", background: "#080808" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span style={{ fontSize: 11, color: "#444", letterSpacing: "0.1em" }}>{filtered.length} COMPANIES</span>
        </div>
      </div>

      {/* Company Grid */}
      <div style={{ padding: "0 40px 60px", maxWidth: 1100, margin: "0 auto" }}>
        {filtered.map((company) => {
          const analysis = analyses[company.id];
          const isLoading = loading[company.id];
          const isExpanded = expanded === company.id;

          return (
            <div key={company.id} className="card"
              style={{ border: "1px solid #111", borderRadius: 6, marginBottom: 8, overflow: "hidden", background: "#0c0c0c" }}>

              {/* Main row */}
              <div style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                {/* Company info */}
                <div style={{ flex: "1 1 300px", minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "Syne, sans-serif", fontSize: 16, fontWeight: 700, color: "#fff" }}>{company.name}</span>
                    <StageChip stage={company.stage} />
                    {company.partnershipHiring && (
                      <span style={{ fontSize: 10, color: "#4ade80", border: "1px solid #1a4a2a", background: "#0d2a1a", padding: "1px 8px", borderRadius: 3, letterSpacing: "0.1em" }}>PARTNER HIRING</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: "#555", marginBottom: 6, letterSpacing: "0.05em" }}>
                    {company.sector} · {company.city} · {company.funding}
                  </div>
                  <p style={{ fontSize: 13, color: "#888", margin: 0, lineHeight: 1.6, maxWidth: 500 }}>{company.description}</p>
                </div>

                {/* Ecosystem tag */}
                <div style={{ flex: "0 1 200px" }}>
                  <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.1em", marginBottom: 4 }}>ECOSYSTEM PLAY</div>
                  <div style={{ fontSize: 12, color: "#666", lineHeight: 1.5 }}>{company.ecosystemPlay}</div>
                </div>

                {/* Action */}
                <div style={{ flex: "0 0 auto" }}>
                  {!analysis && !isLoading && (
                    <button className="analyse-btn"
                      onClick={() => analyse(company)}
                      style={{ padding: "8px 18px", fontSize: 12, background: "transparent", color: "#888", border: "1px solid #222", borderRadius: 4, cursor: "pointer", letterSpacing: "0.08em" }}>
                      Analyse Fit →
                    </button>
                  )}
                  {isLoading && (
                    <div style={{ fontSize: 12, color: "#444", letterSpacing: "0.1em" }}>
                      <span style={{ display: "inline-block", animation: "pulse 1s infinite" }}>
                        Analysing...
                      </span>
                    </div>
                  )}
                  {analysis && !isLoading && (
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: verdictColor(analysis.verdict), letterSpacing: "0.05em", marginBottom: 6 }}>
                        {analysis.verdict}
                      </div>
                      <ScoreMeter score={analysis.score} />
                      <button onClick={() => setExpanded(isExpanded ? null : company.id)}
                        style={{ marginTop: 8, fontSize: 11, color: "#444", background: "none", border: "none", cursor: "pointer", letterSpacing: "0.05em" }}>
                        {isExpanded ? "▲ Hide" : "▼ Details"}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Analysis panel */}
              {analysis && isExpanded && (
                <div style={{ borderTop: "1px solid #111", padding: "20px 24px", background: "#080808" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
                    <div>
                      <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.12em", marginBottom: 8 }}>WHY THIS SCORE</div>
                      <p style={{ fontSize: 13, color: "#777", margin: 0, lineHeight: 1.7 }}>{analysis.why}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.12em", marginBottom: 8 }}>PARTNERSHIP ANGLE</div>
                      <p style={{ fontSize: 13, color: "#777", margin: 0, lineHeight: 1.7 }}>{analysis.angle}</p>
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "#333", letterSpacing: "0.12em", marginBottom: 8 }}>FIRST MOVE</div>
                      <p style={{ fontSize: 13, color: "#4ade80", margin: 0, lineHeight: 1.7, fontWeight: 500 }}>{analysis.firstMove}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#333", fontSize: 13, letterSpacing: "0.1em" }}>
            NO COMPANIES MATCH THESE FILTERS
          </div>
        )}
      </div>
    </div>
  );
}
