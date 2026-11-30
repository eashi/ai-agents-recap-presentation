import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const ContextContents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fill = interpolate(frame, [0.3 * fps, 4.4 * fps], [0, 88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 390, top: 306, width: 820, height: 356, padding: "26px 30px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="box-title" style={{ fontSize: 23, letterSpacing: 2, fontWeight: 700, color: "var(--muted)" }}>CONTEXT WINDOW</div>
          <div style={{ marginLeft: "auto", fontSize: 22, fontWeight: 700, color: "var(--muted)" }}>FINITE SPACE · {Math.round(fill)}%</div>
        </div>
        <div style={{ marginTop: 16, height: 12, borderRadius: 10, background: "var(--subtle)", overflow: "hidden" }}>
          <div style={{ height: "100%", background: "var(--accent)", width: `${fill}%` }} />
        </div>
        <div style={{ marginTop: 24, background: "var(--inset)", borderLeft: "6px solid var(--accent)", borderRadius: 8, padding: "15px 18px", fontSize: 28, lineHeight: 1.5, color: "var(--text)" }}>
          <div style={{ opacity: appear(0.3), fontWeight: 700 }}>“I live in Oslo.</div>
          <div style={{ opacity: appear(1.7), fontWeight: 700 }}>I enjoy hiking, cooking, and reading.</div>
          <div style={{ opacity: appear(3.2), fontWeight: 700 }}>What city do I live in?”</div>
        </div>
      </div>
    </>
  );
};

export const ContextSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Context</div>
    <ContextContents />
  </AbsoluteFill>
);
