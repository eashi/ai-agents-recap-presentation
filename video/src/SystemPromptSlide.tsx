import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const SystemPromptFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 350, width: 310, height: 300, padding: "24px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ marginTop: 16, color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>QUESTION</div>
        <div style={{ marginTop: 7, fontSize: 25, lineHeight: 1.2, fontWeight: 700 }}>“What’s your favorite movie?”</div>
        <div style={{ marginTop: 14, paddingTop: 11, borderTop: "1px solid #d5e0dc", opacity: appear(7.2) }}>
          <div style={{ color: "#425a69", fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>REPLY FROM HARNESS</div>
          <div style={{ marginTop: 5, color: "#006b62", fontSize: 21, lineHeight: 1.2, fontWeight: 700 }}>“I can help with weather questions.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 455, top: 280, width: 620, height: 420, padding: "25px", boxSizing: "border-box", borderRadius: 22, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 25, top: 68, width: 570, height: 135, padding: "15px 20px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 12, background: "#1c2b33" }}>
          <div style={{ color: "#9de2d1", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>SYSTEM PROMPT · HIGHER PRIORITY</div>
          <div style={{ marginTop: 8, fontSize: 22, lineHeight: 1.25, fontWeight: 700 }}>“You are a weather assistant.<br />Answer weather questions only.”</div>
        </div>
        <div style={{ position: "absolute", left: 25, top: 215, width: 570, height: 98, padding: "13px 20px", boxSizing: "border-box", borderRadius: 12, background: "#ffffff", color: "#172a3a", opacity: appear(1.7) }}>
          <div style={{ color: "#425a69", fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>USER REQUEST</div>
          <div style={{ marginTop: 6, fontSize: 22, fontWeight: 700 }}>“What’s your favorite movie?”</div>
        </div>
        <div style={{ position: "absolute", left: 25, top: 326, width: 570, height: 68, padding: "10px 20px", boxSizing: "border-box", borderRadius: 12, border: "1px solid #648c85", background: "#1c2b33", opacity: appear(6.1) }}>
          <div style={{ color: "#9de2d1", fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>MODEL REPLY · RECEIVED</div>
          <div style={{ marginTop: 3, fontSize: 20, lineHeight: 1.2, fontWeight: 700 }}>“I can help with weather questions.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 365, width: 310, height: 250, padding: "26px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 22, color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(5.1) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 10, color: "#006b62", fontSize: 25, lineHeight: 1.28, fontWeight: 700, opacity: appear(5.1) }}>“I can help with weather questions.”</div>
      </div>

      <div style={{ position: "absolute", left: 1081, top: 425, width: 101, textAlign: "center", color: "#425a69", fontSize: 14, lineHeight: 1.2, fontWeight: 700, opacity: appear(2.7) }}>SYSTEM PROMPT<br />+ REQUEST</div>
      <div style={{ position: "absolute", left: 1081, top: 512, width: 101, textAlign: "center", color: "#425a69", fontSize: 14, lineHeight: 1.2, fontWeight: 700, opacity: appear(5.2) }}>MODEL REPLY<br />TO HARNESS</div>
      <FlowArrow x1={412} y1={484} x2={450} y2={484} timings={[[1.7, 2.2]]} />
      <FlowArrow x1={1082} y1={484} x2={1182} y2={484} timings={[[2.7, 3.8]]} />
      <FlowArrow x1={1182} y1={555} x2={1082} y2={555} timings={[[5.2, 6.1]]} />
      <FlowArrow x1={450} y1={620} x2={412} y2={620} timings={[[6.5, 7.2]]} />

      <div style={{ position: "absolute", left: 100, top: 730, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 27, fontSize: 32, fontWeight: 700, opacity: appear(7.2) }}>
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
