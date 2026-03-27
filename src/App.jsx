import { useState, useEffect, useRef } from "react";

const SECTIONS = [
  { id: "overview", title: "Paper overview", icon: "◆" },
  { id: "genealogy", title: "Psychology → AI genealogy", icon: "◇" },
  { id: "rote", title: "Rote learning reappraisal", icon: "□" },
  { id: "diagnosis", title: "Structural diagnosis", icon: "△" },
  { id: "resynth", title: "ReSynth framework", icon: "○" },
  { id: "ptolemaic", title: "Ptolemaic objection", icon: "⊕" },
  { id: "scoring", title: "Interactive scoring", icon: "✦" },
];

const PARADIGM_DATA = [
  {
    psych: "Behaviorism",
    ai: "Reinforcement learning",
    strength: "Environmental feedback loop",
    inherited: "No internal knowledge structure",
    detail: "RL agents encode statistical regularities in the reward landscape, not a structured understanding of why certain actions lead to certain outcomes. Cannot distinguish rule-learning from memorized responses (Chomsky, 1959).",
    color: "#D85A30",
  },
  {
    psych: "Cognitivism",
    ai: "Deep learning + RAG",
    strength: "Internal representation and retrieval",
    inherited: "Opaque, entangled parameters",
    detail: "Representations encoded in millions of parameters are neither interpretable nor compositionally structured. Statistical compressions of training distribution, not organized knowledge permitting principled update or modular reuse. Catastrophic forgetting is structural.",
    color: "#378ADD",
  },
  {
    psych: "Constructivism",
    ai: "Curriculum / transfer learning",
    strength: "Active knowledge building",
    inherited: "No formal construction operators",
    detail: "Correctly insists knowledge is built, not absorbed, but does not specify operators by which construction proceeds, constraints under which it operates, or structural properties the resulting knowledge must satisfy.",
    color: "#1D9E75",
  },
  {
    psych: "Rote learning (Eastern)",
    ai: "Structured pre-learning (proposed)",
    strength: "Organized representational fragments",
    inherited: "Western reduction to passive storage",
    detail: "The Eastern five-phase cycle (repetition → memorization → understanding → practice → reviewing) positions memorization as an active, structured first stage producing organized prerequisites for understanding, not its terminus.",
    color: "#D4537E",
  },
];

const TRIMODULE = [
  {
    name: "Intellect",
    notation: "δ, ρ, A",
    role: "Universal reasoning engine",
    ops: "Decomposition (δ) ↔ Recomposition (ρ)",
    desc: "Domain-agnostic operators forming a closed algebra A. Decomposition reveals constraints governing a phenomenon; recomposition assembles configurations satisfying those constraints, including configurations never directly observed.",
    support: "ICLR 2025 modular NN review [39]: modular networks achieve superior compositional learning and sample efficiency. Progressive neural networks [40]: immunity to forgetting through architectural separation.",
    color: "#7F77DD",
    bg: "#EEEDFE",
  },
  {
    name: "Identity",
    notation: "I",
    role: "Purpose and direction",
    ops: "Impulses → Continuous attention",
    desc: "Defines why the Intellect reasons and what it attends to. Operates upstream: determines which constraints the Intellect foregrounds, which operators it prioritizes, and what knowledge structure results. Alignment by design, not correction.",
    support: "STP framework [47] (Sharan et al., 2026): confining hidden-state trajectories to a semantic geodesic achieves 16× greater data efficiency. Critical finding: what matters is direction, not scale.",
    color: "#D85A30",
    bg: "#FAECE7",
  },
  {
    name: "Memory",
    notation: "Active + Passive",
    role: "Structured knowledge map",
    ops: "Constraint-to-operator signatures",
    desc: "Not compressed parameters but structured records: which constraints were detected, which operators applied, what understanding resulted. Active memory for current reasoning workspace; passive memory surfaces relevant prior signatures.",
    support: "Kandpal et al. [43]: GPT-4 factual precision drops below 40% for low-frequency entities vs. 90%+ for popular ones. Models compensate through analogy rather than structured retrieval.",
    color: "#1D9E75",
    bg: "#E1F5EE",
  },
];

const CRITERIA = [
  { id: "novelty", label: "Novelty & originality", max: 10, desc: "Cross-cultural rote learning bridge, trimodular separation thesis, Ptolemaic analogy" },
  { id: "rigor", label: "Theoretical rigor", max: 10, desc: "Aizawa's P* argument, closed algebra claim, scope condition (E) distinction" },
  { id: "evidence", label: "Empirical support", max: 10, desc: "Kirkpatrick, FORGE, Mirzadeh, Li et al., STP framework, Kandpal" },
  { id: "clarity", label: "Clarity of exposition", max: 10, desc: "Genealogy tables, three original figures, structural argument flow" },
  { id: "scope", label: "Scope & ambition", max: 10, desc: "Four paradigms, cross-cultural analysis, systematicity debate, framework proposal" },
  { id: "limitations", label: "Acknowledged limitations", max: 10, desc: "Theoretical focus, empirical validation deferred, Identity paper forthcoming" },
];

const EASTERN_PHASES = [
  { phase: "Repetition", desc: "Systematic exposure under constrained rules", map: "Environment interaction", resynth: "Memory — initial constraint exposure" },
  { phase: "Memorization", desc: "Stable, retrievable representational fragments", map: "Passive memory acquisition", resynth: "Memory — constraint signature storage" },
  { phase: "Understanding", desc: "Decomposition and recomposition of fragments", map: "Intellect operations", resynth: "Intellect — δ and ρ applied to fragments" },
  { phase: "Practice", desc: "Consolidation through repeated application", map: "Active memory refinement", resynth: "Memory ↔ Intellect — signature testing" },
  { phase: "Reviewing", desc: "Refinement and strengthening of mappings", map: "Signature consolidation", resynth: "Memory — long-term passive storage" },
];

const KEYWORDS = [
  "Philosophy of Artificial Intelligence",
  "Cognitive Architecture",
  "Systematicity",
  "Connectionism",
  "Compositionality",
  "Learning Theory",
];

function AnimatedCounter({ target, duration = 1200 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.round(p * target));
      if (p < 1) ref.current = requestAnimationFrame(step);
    };
    ref.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(ref.current);
  }, [target, duration]);
  return val;
}

function MetricCard({ label, value, suffix = "", accent }) {
  return (
    <div style={{
      background: "var(--color-background-secondary)",
      borderRadius: "var(--border-radius-md)",
      padding: "14px 18px",
      minWidth: 0,
    }}>
      <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 500, color: accent || "var(--color-text-primary)", lineHeight: 1.1 }}>
        <AnimatedCounter target={value} />{suffix}
      </div>
    </div>
  );
}

function ParadigmCard({ d, expanded, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: "var(--color-background-primary)",
        border: `0.5px solid ${expanded ? d.color : "var(--color-border-tertiary)"}`,
        borderRadius: "var(--border-radius-lg)",
        padding: "16px 20px",
        cursor: "pointer",
        transition: "all 0.25s ease",
        borderLeft: `3px solid ${d.color}`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary)" }}>{d.psych}</div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginTop: 2 }}>→ {d.ai}</div>
        </div>
        <div style={{ fontSize: 18, color: "var(--color-text-tertiary)", transform: expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▾</div>
      </div>
      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "0.5px solid var(--color-border-tertiary)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Strength inherited</div>
              <div style={{ fontSize: 13, color: "var(--color-text-success)" }}>{d.strength}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Limitation inherited</div>
              <div style={{ fontSize: 13, color: "var(--color-text-danger)" }}>{d.inherited}</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>{d.detail}</div>
        </div>
      )}
    </div>
  );
}

function TrimoduleViz({ active, setActive }) {
  const m = TRIMODULE[active];
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {TRIMODULE.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActive(i)}
            style={{
              flex: 1,
              padding: "12px 8px",
              border: active === i ? `2px solid ${t.color}` : "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
              background: active === i ? t.bg : "transparent",
              cursor: "pointer",
              transition: "all 0.2s",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 500, color: active === i ? t.color : "var(--color-text-primary)" }}>{t.name}</div>
            <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginTop: 2, fontFamily: "var(--font-mono)" }}>{t.notation}</div>
          </button>
        ))}
      </div>
      <div style={{
        background: m.bg,
        borderRadius: "var(--border-radius-lg)",
        padding: "20px 24px",
        borderLeft: `3px solid ${m.color}`,
        transition: "all 0.3s",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: m.color, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>{m.role}</div>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", fontFamily: "var(--font-mono)" }}>{m.ops}</div>
        </div>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 14 }}>{m.desc}</div>
        <div style={{ padding: "10px 14px", background: "rgba(0,0,0,0.04)", borderRadius: "var(--border-radius-md)" }}>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Empirical support</div>
          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{m.support}</div>
        </div>
      </div>
    </div>
  );
}

function PtolemaicPanel() {
  const [side, setSide] = useState("both");
  return (
    <div>
      <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
        Figure 3 addresses a potential objection: that ReSynth merely replaces one set of auxiliary hypotheses with another. The paper uses the Ptolemy–Copernicus distinction to clarify the structural difference between P* corrections and scope conditions.
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {[
          { v: "both", l: "Side by side" },
          { v: "conn", l: "Connectionism" },
          { v: "resynth", l: "ReSynth" },
        ].map((b) => (
          <button key={b.v} onClick={() => setSide(b.v)} style={{
            padding: "6px 14px", fontSize: 12,
            border: side === b.v ? "0.5px solid var(--color-border-secondary)" : "0.5px solid var(--color-border-tertiary)",
            borderRadius: 999,
            background: side === b.v ? "var(--color-background-primary)" : "transparent",
            color: side === b.v ? "var(--color-text-primary)" : "var(--color-text-secondary)",
            cursor: "pointer", fontWeight: side === b.v ? 500 : 400,
          }}>{b.l}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: (side === "both") ? "1fr 1fr" : "1fr", gap: 12 }}>
        {(side === "both" || side === "conn") && (
          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "18px 20px",
          }}>
            <div style={{ fontSize: 12, color: "#E24B4A", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Connectionism (Ptolemaic)</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Base theory", value: "Nodes + weights" },
                { label: "Requires", value: "P* (arbitrary auxiliary hypotheses)" },
                { label: "Examples of P*", value: "CoT, RLHF, RAG, ..." },
                { label: "Systematic output", value: "Possible, not necessary" },
                { label: "Status", value: "Saves phenomena, wrong way" },
              ].map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", flexShrink: 0 }}>{r.label}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-primary)", textAlign: "right" }}>{r.value}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, padding: "8px 12px", background: "var(--color-background-danger)", borderRadius: "var(--border-radius-md)", fontSize: 11, color: "var(--color-text-danger)", textAlign: "center" }}>
              ≈ Ptolemy + colinearity hypothesis
            </div>
          </div>
        )}

        {(side === "both" || side === "resynth") && (
          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "18px 20px",
          }}>
            <div style={{ fontSize: 12, color: "#1D9E75", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>ReSynth (Copernican)</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Base theory", value: "Intellect (δ, ρ) — closed algebra A" },
                { label: "Operates on", value: "E (scope condition, external to theory)" },
                { label: "No P* needed", value: "Systematicity from algebra alone" },
                { label: "Systematic output", value: "Necessary consequence" },
                { label: "Status", value: "Saves phenomena, right way" },
              ].map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", flexShrink: 0 }}>{r.label}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-primary)", textAlign: "right" }}>{r.value}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, padding: "8px 12px", background: "var(--color-background-success)", borderRadius: "var(--border-radius-md)", fontSize: 11, color: "var(--color-text-success)", textAlign: "center" }}>
              ≈ Copernicus: orbits follow from heliocentrism alone
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: 16, padding: "14px 18px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 6 }}>Key distinction (Fig. 3)</div>
        <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
          E is <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>external</span> to the theory (what the algebra operates on). P* is <span style={{ fontWeight: 500, color: "var(--color-text-primary)" }}>internal</span> (a hypothesis the base theory does not entail). ReSynth claims systematicity follows from the closed algebra of the Intellect operating on any scope condition E, without requiring auxiliary hypotheses conjoined to the theory.
        </div>
      </div>
    </div>
  );
}

function ScoringPanel({ scores, setScores }) {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const max = CRITERIA.length * 10;
  const pct = Math.round((total / max) * 100);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Composite score</div>
          <div style={{ fontSize: 32, fontWeight: 500, color: "var(--color-text-primary)" }}>{total}<span style={{ fontSize: 16, color: "var(--color-text-secondary)" }}>/{max}</span></div>
        </div>
        <div style={{
          width: 56, height: 56, borderRadius: "50%",
          border: `3px solid ${pct >= 70 ? "#1D9E75" : pct >= 50 ? "#EF9F27" : "#E24B4A"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, fontWeight: 500,
          color: pct >= 70 ? "#1D9E75" : pct >= 50 ? "#EF9F27" : "#E24B4A",
        }}>
          {pct}%
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {CRITERIA.map((c) => (
          <div key={c.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{c.label}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{scores[c.id]}/{c.max}</div>
            </div>
            <input
              type="range" min={0} max={c.max} step={1}
              value={scores[c.id]}
              onChange={(e) => setScores({ ...scores, [c.id]: parseInt(e.target.value) })}
              style={{ width: "100%", accentColor: "#7F77DD" }}
            />
            <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginTop: 2 }}>{c.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, padding: "14px 18px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 8 }}>Score distribution</div>
        <div style={{ display: "flex", gap: 3, height: 32, alignItems: "flex-end" }}>
          {CRITERIA.map((c) => (
            <div key={c.id} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                width: "100%",
                height: `${(scores[c.id] / c.max) * 32}px`,
                background: "#7F77DD",
                borderRadius: 2,
                transition: "height 0.2s",
                minHeight: 2,
              }} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
          {CRITERIA.map((c) => (
            <div key={c.id} style={{ flex: 1, fontSize: 9, color: "var(--color-text-tertiary)", textAlign: "center", lineHeight: 1.2 }}>
              {c.label.split(" ")[0]}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("overview");
  const [expandedParadigm, setExpandedParadigm] = useState(null);
  const [activeModule, setActiveModule] = useState(0);
  const [activePhase, setActivePhase] = useState(0);
  const [scores, setScores] = useState({
    novelty: 8, rigor: 7, evidence: 7, clarity: 8, scope: 9, limitations: 6,
  });

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--color-text-primary)", maxWidth: 720, margin: "0 auto", padding: "0 0 2rem" }}>

      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 11, color: "#7F77DD", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500, marginBottom: 6 }}>Evaluation portal</div>
        <div style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.3, marginBottom: 8 }}>How psychological learning paradigms shaped and constrained artificial intelligence</div>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.5, marginBottom: 10 }}>
          Eponon, A.A.¹*, Batyrshin, I.¹, Maldonado-Sifuentes, C.E.¹, Sidorov, G.¹
        </div>
        <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>
          ¹ Centro de Investigación en Computación (CIC), Instituto Politécnico Nacional (IPN), Mexico City
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 10 }}>
          {KEYWORDS.map((k) => (
            <span key={k} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 999,
              background: "var(--color-background-secondary)",
              color: "var(--color-text-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
            }}>{k}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 28, position: "sticky", top: 0, zIndex: 10, background: "var(--color-background-tertiary)", paddingBottom: 12, paddingTop: 4 }}>
        {SECTIONS.map((s) => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            padding: "6px 14px", fontSize: 12,
            fontWeight: activeSection === s.id ? 500 : 400,
            border: activeSection === s.id ? "0.5px solid var(--color-border-secondary)" : "0.5px solid var(--color-border-tertiary)",
            borderRadius: 999,
            background: activeSection === s.id ? "var(--color-background-primary)" : "transparent",
            color: activeSection === s.id ? "var(--color-text-primary)" : "var(--color-text-secondary)",
            cursor: "pointer", transition: "all 0.15s", whiteSpace: "nowrap",
          }}>
            <span style={{ marginRight: 4, fontSize: 10 }}>{s.icon}</span>{s.title}
          </button>
        ))}
      </div>

      {activeSection === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 12, marginBottom: 24 }}>
            <MetricCard label="References" value={47} accent="#378ADD" />
            <MetricCard label="Paradigms" value={4} accent="#D85A30" />
            <MetricCard label="Figures" value={3} accent="#1D9E75" />
            <MetricCard label="Modules" value={3} accent="#7F77DD" />
          </div>

          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "20px 24px",
            marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 10 }}>Central thesis</div>
            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
              The dominant AI paradigms inherited structural limitations from the psychological learning theories that inspired them. These are not engineering oversights but manifestations of a single architectural choice: the entanglement of reasoning, purpose, and knowledge in shared representational substrates. Systematic behavior, in the sense demanded by the systematicity debate, can only be a structural consequence of the architecture when the instruments of cognition are kept functionally independent.
            </div>
          </div>

          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "20px 24px",
          }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Fourfold contribution</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { n: "1", t: "Genealogy with precision", d: "Traces psychology → AI identifying specific assumptions carried forward and specific limitations inherited" },
                { n: "2", t: "Cross-cultural bridge", d: "Eastern rote learning as structured pre-learning phase — novel connection to modular AI architecture" },
                { n: "3", t: "Systematicity argument", d: "Aizawa's P* applied to CoT, RAG, RLHF as auxiliary hypotheses — structural not superficial" },
                { n: "4", t: "ReSynth framework", d: "Trimodular separation where adaptability is a consequence of design, not a correction applied after the fact" },
              ].map((c) => (
                <div key={c.n} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: "#EEEDFE", color: "#7F77DD",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 500, flexShrink: 0,
                  }}>{c.n}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{c.t}</div>
                    <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === "genealogy" && (
        <div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
            Each psychological paradigm captured an essential dimension of learning. Each AI paradigm implemented that dimension with engineering success. Each inherited a structural limitation that no amount of refinement within the paradigm can resolve. The paper traces this with four parallel genealogies (Fig. 1).
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PARADIGM_DATA.map((d, i) => (
              <ParadigmCard
                key={d.psych} d={d}
                expanded={expandedParadigm === i}
                onToggle={() => setExpandedParadigm(expandedParadigm === i ? null : i)}
              />
            ))}
          </div>

          <div style={{ marginTop: 24, padding: "16px 20px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 8 }}>Key empirical evidence cited</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { cite: "Kirkpatrick et al. [27]", finding: "Standard NNs suffer catastrophic forgetting — structural consequence of entangled representations" },
                { cite: "Ellefsen et al. [28]", finding: "Evolved modular NNs reduce catastrophic forgetting via selective learning control" },
                { cite: "Mirzadeh et al. [30]", finding: "Math-specialized LLMs fail on compositional grade-school chains" },
                { cite: "Li et al. [31]", finding: "Three systematic failure modes: missing intermediate memory, spurious retrieval, activation drift" },
                { cite: "Sahoo et al. [32]", finding: "Likelihood training rewards local coherence, not logical entailment" },
                { cite: "FORGE [46]", finding: "Accuracy drops dramatically on formally verified novel combinations vs. standard benchmarks" },
              ].map((e) => (
                <div key={e.cite} style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.5 }}>
                  <span style={{ fontWeight: 500, color: "var(--color-text-primary)", fontFamily: "var(--font-mono)", fontSize: 11 }}>{e.cite}</span>{" "}
                  {e.finding}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === "rote" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div style={{
              background: "var(--color-background-primary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-lg)",
              padding: "16px 20px",
            }}>
              <div style={{ fontSize: 12, color: "var(--color-text-danger)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Western view</div>
              <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                Memorization without understanding. Passive storage. Mapped to AI as hard-coded rules, lookup tables, deterministic programming. No path to generalization.
              </div>
            </div>
            <div style={{
              background: "var(--color-background-primary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-lg)",
              padding: "16px 20px",
            }}>
              <div style={{ fontSize: 12, color: "var(--color-text-success)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Eastern view (Li [24], Biggs [26])</div>
              <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
                Structured phase within a broader learning process. Active, constrained memorization producing stable, retrievable representational fragments as prerequisites for understanding.
              </div>
            </div>
          </div>

          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Five-phase cycle → ReSynth mapping</div>
          <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
            {EASTERN_PHASES.map((p, i) => (
              <button key={p.phase} onClick={() => setActivePhase(i)} style={{
                flex: 1, padding: "10px 4px",
                border: activePhase === i ? "0.5px solid var(--color-border-secondary)" : "0.5px solid var(--color-border-tertiary)",
                borderRadius: "var(--border-radius-md)",
                background: activePhase === i ? "var(--color-background-primary)" : "transparent",
                cursor: "pointer", textAlign: "center", transition: "all 0.15s",
              }}>
                <div style={{ fontSize: 20, marginBottom: 2 }}>{i < activePhase ? "●" : i === activePhase ? "◉" : "○"}</div>
                <div style={{ fontSize: 10, fontWeight: activePhase === i ? 500 : 400, color: activePhase === i ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}>{p.phase}</div>
              </button>
            ))}
          </div>

          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "18px 22px",
          }}>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{EASTERN_PHASES[activePhase].phase}</div>
            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.6, marginBottom: 14 }}>{EASTERN_PHASES[activePhase].desc}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--color-text-tertiary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>Pedagogical role</div>
                <div style={{ fontSize: 12, color: "var(--color-text-primary)" }}>{EASTERN_PHASES[activePhase].map}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#7F77DD", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>ReSynth component</div>
                <div style={{ fontSize: 12, color: "var(--color-text-primary)" }}>{EASTERN_PHASES[activePhase].resynth}</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20, padding: "14px 18px", background: "#FBEAF0", borderRadius: "var(--border-radius-md)", borderLeft: "3px solid #D4537E" }}>
            <div style={{ fontSize: 12, color: "#72243E", lineHeight: 1.6 }}>
              Puzzle analogy: rote learning produces groups of connected pieces encoding partial structural relationships. The act of linking groups into a coherent whole relies on understanding; the initial gathering and grouping falls under rote learning. This connection between Eastern pedagogical philosophy and modular AI architecture is, to the authors' knowledge, a novel bridge.
            </div>
          </div>
        </div>
      )}

      {activeSection === "diagnosis" && (
        <div>
          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "20px 24px",
            marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>The entanglement problem</div>
            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
              When reasoning, purpose, and knowledge share the same parameter space, updating one necessarily affects the others. This is not an engineering oversight — it is a structural consequence of the psychological paradigms that shaped the architectures.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
              {[
                { label: "Reasoning", entangled: "Network architecture / policy", paradigm: "← Constructivism" },
                { label: "Purpose", entangled: "Training objective / reward", paradigm: "← Behaviorism" },
                { label: "Knowledge", entangled: "Learned features / weights", paradigm: "← Cognitivism" },
              ].map((f) => (
                <div key={f.label} style={{
                  padding: "12px",
                  background: "var(--color-background-secondary)",
                  borderRadius: "var(--border-radius-md)",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{f.label}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 4 }}>{f.entangled}</div>
                  <div style={{ fontSize: 10, color: "var(--color-text-tertiary)" }}>{f.paradigm}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Aizawa's P* diagnosis [34]</div>
          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "18px 22px",
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7 }}>
              Neither connectionism nor classicism can make systematicity a necessary consequence of the architecture (Aizawa [34], building on Fodor & Pylyshyn [33]). Both permit systematic behavior but do not require it. Producing systematicity requires auxiliary hypotheses (P*) the base theory does not entail.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[
              { technique: "Chain-of-thought [35]", symptom: "Lack of explicit reasoning steps", status: "P* correction" },
              { technique: "RAG [36]", symptom: "Knowledge boundary failures", status: "P* correction" },
              { technique: "RLHF [37]", symptom: "Misaligned outputs", status: "P* correction" },
              { technique: "ReSynth (δ, ρ, A)", symptom: "Entangled architecture", status: "Structural resolution" },
            ].map((t) => (
              <div key={t.technique} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                padding: "10px 16px",
                background: "var(--color-background-secondary)",
                borderRadius: "var(--border-radius-md)",
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{t.technique}</div>
                  <div style={{ fontSize: 11, color: "var(--color-text-tertiary)" }}>{t.symptom}</div>
                </div>
                <div style={{
                  fontSize: 11, padding: "3px 10px", borderRadius: 999, fontWeight: 500,
                  background: t.status === "Structural resolution" ? "#E1F5EE" : "#FAEEDA",
                  color: t.status === "Structural resolution" ? "#085041" : "#633806",
                }}>
                  {t.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSection === "resynth" && (
        <div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
            ReSynth (Reasoning Synthesis) addresses the inherited limitations by separating the cognitive functions that current architectures entangle. Each component is internally autonomous (own rules) but coordinated in operation under the Identity's direction (Fig. 2).
          </div>
          <TrimoduleViz active={activeModule} setActive={setActiveModule} />

          <div style={{ marginTop: 24, fontSize: 14, fontWeight: 500, marginBottom: 12 }}>The separation thesis</div>
          <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            padding: "18px 22px",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { prop: "Independence", desc: "Each component has its own operators, storage, or attention logic. None depends on the internal machinery of the others." },
                { prop: "Coordination", desc: "Identity initiates → Intellect produces mappings → Memory stores → Memory surfaces priors → Identity continuously orients." },
                { prop: "Adaptability", desc: "Each component can be updated independently. Intellect remains universal, Identity reconfigurable, Memory additively extensible." },
              ].map((p) => (
                <div key={p.prop} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#7F77DD", marginTop: 6, flexShrink: 0 }} />
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{p.prop}: </span>
                    <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{p.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 16, padding: "14px 18px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)" }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 6 }}>Empirical validation status</div>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)", lineHeight: 1.6 }}>
              Theoretical argument and psychological genealogy are the focus. Empirical validation including syntactic parsing as a test domain for the Intellect is ongoing. A dedicated paper on the Identity component is forthcoming.
            </div>
          </div>
        </div>
      )}

      {activeSection === "ptolemaic" && <PtolemaicPanel />}

      {activeSection === "scoring" && (
        <div>
          <div style={{ fontSize: 13, color: "var(--color-text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
            Evaluate the paper across six dimensions. The composite score and distribution update in real time.
          </div>
          <ScoringPanel scores={scores} setScores={setScores} />
        </div>
      )}

      <div style={{ marginTop: 40, paddingTop: 16, borderTop: "0.5px solid var(--color-border-tertiary)", fontSize: 11, color: "var(--color-text-tertiary)", textAlign: "center" }}>
        Interactive evaluation portal · Eponon et al. — CIC-IPN
      </div>
    </div>
  );
}
