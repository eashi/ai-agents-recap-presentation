import { AbsoluteFill } from "remotion";

const terms = [
  { title: "Model", reminder: "Predicts text from input" },
  { title: "Context", reminder: "Information the model can use" },
  { title: "Harness", reminder: "Software around the model" },
  { title: "System Prompt", reminder: "Higher-priority guidance" },
  { title: "Instructions", reminder: "Reusable directions for a task" },
  { title: "RAG", reminder: "Retrieved content added to context" },
  { title: "Tools", reminder: "Functions or services an agent can use" },
  { title: "MCP", reminder: "A protocol for connecting capabilities" },
  { title: "Session", reminder: "Related turns and state" },
  { title: "Agents", reminder: "Roles, instructions, tools and context" },
  { title: "Agent Loop", reminder: "Try, check, and adjust" },
  { title: "Skills", reminder: "Reusable instructions loaded on demand" },
  { title: "Hosted Harness", reminder: "A harness run as a service" },
];

const RecapGrid: React.FC = () => (
  <div style={{ position: "absolute", left: 100, top: 275, width: 1400, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px 20px" }}>
    {terms.map((term, index) => (
      <div key={term.title} style={{ height: 100, padding: "14px 20px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 16, background: "var(--panel)", gridColumn: index === terms.length - 1 ? "2" : undefined }}>
        <div style={{ color: "var(--accent)", fontSize: 27, fontWeight: 700 }}>{term.title}</div>
        <div style={{ marginTop: 6, color: "var(--muted)", fontSize: 20 }}>{term.reminder}</div>
      </div>
    ))}
  </div>
);

export const TerminologyRecapSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Terminology recap</div>
    <RecapGrid />
  </AbsoluteFill>
);
