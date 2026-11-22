import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const ink = "var(--text)";
const muted = "var(--muted)";
const teal = "var(--accent)";

const Token: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      display: "inline-block",
      padding: "8px 12px",
      borderRadius: 10,
      border: "2px solid var(--accent)",
      background: "var(--inset)",
      color: "var(--text)",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
      fontSize: 25,
      fontWeight: 700,
      whiteSpace: "pre",
    }}
  >
    {children}
  </span>
);

export const ModelSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const outputOpacity = interpolate(frame, [4.2 * fps, 4.5 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "var(--slide)", color: ink, fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: teal, fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 01
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>
      Model
    </div>
    <div style={{ position: "absolute", left: 103, top: 225, color: muted, fontSize: 32 }}>
      Text in. Text out. In pieces called tokens.
    </div>

    <FlowArrow x1={592} y1={434} x2={1072} y2={434} timings={[[0.4, 65 / 30]]} />
    <FlowArrow x1={1072} y1={575} x2={592} y2={575} timings={[[2.6, 4.5]]} />

    <div style={{ position: "absolute", left: 100, top: 300, width: 480, height: 390, background: "var(--panel)", border: "2px solid var(--border)", borderRadius: 20, padding: "24px 28px", boxSizing: "border-box" }}>
      <div style={{ color: teal, fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>YOU</div>
      <div style={{ marginTop: 18, color: muted, fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>INPUT</div>
      <div style={{ marginTop: 8, fontSize: 32, fontWeight: 700 }}>“Say hello”</div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}><Token>Say</Token><Token>{" hello"}</Token></div>
      <div style={{ marginTop: 15, paddingTop: 12, borderTop: "1px solid var(--border)", opacity: outputOpacity }}>
        <div style={{ color: muted, fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>POSSIBLE OUTPUTS</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}><Token>Hello</Token><Token>!</Token></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}><Token>Hi</Token><Token>!</Token></div>
      </div>
    </div>

    <div className="strong-panel" style={{ position: "absolute", left: 1080, top: 365, width: 420, height: 245, background: "var(--panel-strong)", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
      <div style={{ color: "var(--accent)", fontSize: 22, letterSpacing: 3, fontWeight: 700 }}>BLACK BOX</div>
      <div style={{ marginTop: 16, fontSize: 51, fontWeight: 700 }}>Model</div>
      <div style={{ marginTop: 14, fontSize: 25, color: "var(--muted)" }}>predicts what comes next</div>
    </div>

    </AbsoluteFill>
  );
};
