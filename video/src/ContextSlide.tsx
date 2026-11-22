import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const ContextContents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 306, width: 820, height: 356, padding: "26px 30px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 23, letterSpacing: 2, fontWeight: 700, color: "var(--muted)" }}>CONTEXT WINDOW</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--muted)" }}>FINITE SPACE</div>
        </div>
        <div style={{ marginTop: 16, height: 12, borderRadius: 10, background: "var(--subtle)", overflow: "hidden" }}>
          <div style={{ height: "100%", background: "var(--accent)", width: `${interpolate(frame, [0.3 * fps, 4.7 * fps], [0, 88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%` }} />
        </div>
        <div style={{ marginTop: 24, background: "var(--inset)", borderLeft: "6px solid var(--accent)", borderRadius: 8, padding: "15px 18px", fontSize: 28, lineHeight: 1.5, color: "var(--text)" }}>
          <div style={{ opacity: appear(0.3), fontWeight: 700 }}>“I live in Oslo.”</div>
          <div style={{ opacity: appear(1.7) }}>I enjoy hiking, cooking, and reading.</div>
          <div style={{ opacity: appear(3.2), fontWeight: 700 }}>What city do I live in?”</div>
        </div>
      </div>
      <div className="strong-panel" style={{ position: "absolute", left: 983, top: 339, width: 517, minHeight: 266, padding: "28px 32px", boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", opacity: appear(4.5) }}>
        <div style={{ color: "var(--accent)", fontSize: 21, letterSpacing: 2, fontWeight: 700 }}>LIMITED SPACE</div>
        <div style={{ marginTop: 26, fontSize: 43, lineHeight: 1.15, fontWeight: 700 }}>Only so much fits.</div>
        <div style={{ marginTop: 20, color: "var(--muted)", fontSize: 27, lineHeight: 1.3 }}>Context is measured in tokens.</div>
        <div style={{ marginTop: 14, color: "var(--muted)", fontSize: 20 }}>Fill level is illustrative.</div>
      </div>
    </>
  );
};

export const ContextSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 02
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Context</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>The information the model can consider at once.</div>
    <ContextContents />
  </AbsoluteFill>
);
