import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const ContextContents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 306, width: 820, height: 356, padding: "26px 30px", boxSizing: "border-box", border: "2px solid #aebfb9", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 23, letterSpacing: 2, fontWeight: 700, color: "#425a69" }}>CONTEXT WINDOW</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#425a69" }}>FINITE SPACE</div>
        </div>
        <div style={{ marginTop: 16, height: 12, borderRadius: 10, background: "#e4ece8", overflow: "hidden" }}>
          <div style={{ height: "100%", background: "#006b62", width: `${interpolate(frame, [0.3 * fps, 4.7 * fps], [0, 88], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%` }} />
        </div>
        <div style={{ marginTop: 24, background: "#e4f2ee", borderLeft: "6px solid #006b62", borderRadius: 8, padding: "15px 18px", fontSize: 28, lineHeight: 1.5, color: "#173c39" }}>
          <div style={{ opacity: appear(0.3), fontWeight: 700 }}>“I live in Oslo.</div>
          <div style={{ opacity: appear(1.7) }}>I enjoy hiking, cooking, and reading.</div>
          <div style={{ opacity: appear(3.2), fontWeight: 700 }}>What city do I live in?”</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 983, top: 339, width: 517, minHeight: 266, padding: "28px 32px", boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", opacity: appear(4.5) }}>
        <div style={{ color: "#9de2d1", fontSize: 21, letterSpacing: 2, fontWeight: 700 }}>LIMITED SPACE</div>
        <div style={{ marginTop: 26, fontSize: 43, lineHeight: 1.15, fontWeight: 700 }}>Only so much fits.</div>
        <div style={{ marginTop: 20, color: "#e2edeb", fontSize: 27, lineHeight: 1.3 }}>Context is measured in tokens.</div>
        <div style={{ marginTop: 14, color: "#e2edeb", fontSize: 20 }}>Fill level is illustrative.</div>
      </div>
    </>
  );
};

export const ContextSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 02
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Context</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>The information the model can consider at once.</div>
    <ContextContents />
    <div style={{ position: "absolute", left: 100, top: 703, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 26, fontSize: 32, fontWeight: 700 }}>In long inputs, relevant details can be harder to use.</div>
    <div style={{ position: "absolute", left: 100, top: 797, color: "#425a69", fontSize: 22 }}>At the limit, content may be trimmed or the request rejected.</div>
  </AbsoluteFill>
);
