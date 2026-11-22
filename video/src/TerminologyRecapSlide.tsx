import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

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
  { title: "Hosted Harness", reminder: "A harness run as a service" },
];

const RecapGrid: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", left: 100, top: 305, width: 1400, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "15px 20px" }}>
      {terms.map((term, index) => {
        const start = index * 24;
        return (
          <div key={term.title} style={{ height: 112, padding: "17px 22px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 16, background: "var(--panel)", opacity: interpolate(frame, [start, start + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <div style={{ color: "var(--accent)", fontSize: 28, fontWeight: 700 }}>{term.title}</div>
            <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 21 }}>{term.reminder}</div>
          </div>
        );
      })}
    </div>
  );
};

export const TerminologyRecapSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 13
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Terminology recap</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>The concepts we demystified, at a glance.</div>
    <RecapGrid />
  </AbsoluteFill>
);
