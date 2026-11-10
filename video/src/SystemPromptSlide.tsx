import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const SystemPromptFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 380, width: 310, height: 220, padding: "26px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ marginTop: 23, color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>QUESTION</div>
        <div style={{ marginTop: 8, fontSize: 27, lineHeight: 1.25, fontWeight: 700 }}>“What’s your favorite movie?”</div>
      </div>

      <div style={{ position: "absolute", left: 455, top: 300, width: 620, height: 390, padding: "25px", boxSizing: "border-box", borderRadius: 22, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 25, top: 76, width: 570, height: 145, padding: "17px 20px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 12, background: "#1c2b33" }}>
          <div style={{ color: "#9de2d1", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>SYSTEM PROMPT · HIGHER PRIORITY</div>
          <div style={{ marginTop: 10, fontSize: 23, lineHeight: 1.3, fontWeight: 700 }}>“You are a weather assistant.<br />Answer weather questions only.”</div>
        </div>
        <div style={{ position: "absolute", left: 25, top: 239, width: 570, height: 116, padding: "15px 20px", boxSizing: "border-box", borderRadius: 12, background: "#ffffff", color: "#172a3a", opacity: appear(1.7) }}>
          <div style={{ color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>USER REQUEST</div>
          <div style={{ marginTop: 8, fontSize: 23, fontWeight: 700 }}>“What’s your favorite movie?”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 365, width: 310, height: 250, padding: "26px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 22, color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(6.1) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 10, color: "#006b62", fontSize: 25, lineHeight: 1.28, fontWeight: 700, opacity: appear(6.1) }}>“I can help with weather questions.”</div>
      </div>

      <div style={{ position: "absolute", left: 1081, top: 425, width: 101, textAlign: "center", color: "#425a69", fontSize: 14, lineHeight: 1.2, fontWeight: 700, opacity: appear(3.9) }}>INSTRUCTION<br />+ REQUEST</div>
      <svg aria-hidden="true" width="38" height="20" viewBox="0 0 38 20" style={{ position: "absolute", left: 412, top: 474 }}>
        <path d="M 2 10 H 36 M 26 4 L 36 10 L 26 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" width="100" height="20" viewBox="0 0 100 20" style={{ position: "absolute", left: 1082, top: 474 }}>
        <path d="M 2 10 H 98 M 88 4 L 98 10 L 88 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", top: 477, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(2.3, 3, 408, 438) }} />
      <div style={{ position: "absolute", top: 477, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(4.5, 5.4, 1090, 1167) }} />

      <div style={{ position: "absolute", left: 100, top: 730, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 27, fontSize: 32, fontWeight: 700, opacity: appear(6.6) }}>
        Guides behaviour — not a guarantee of accuracy or compliance.
      </div>
    </>
  );
};

export const SystemPromptSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 04
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>System Prompt</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>A higher-priority instruction can guide the model’s response.</div>
    <SystemPromptFlow />
  </AbsoluteFill>
);
