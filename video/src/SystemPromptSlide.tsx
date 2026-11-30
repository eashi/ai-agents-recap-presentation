import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const SystemPromptFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 350, width: 310, height: 535, padding: "24px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ marginTop: 16, color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>QUESTION</div>
        <div style={{ marginTop: 7, fontSize: 29, lineHeight: 1.25, fontWeight: 700 }}>“What's your favorite movie?”</div>
        <div style={{ marginTop: 36, paddingTop: 20, borderTop: "1px solid var(--border)", opacity: appear(7.2) }}>
          <div style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>REPLY FROM HARNESS</div>
          <div style={{ marginTop: 7, color: "var(--accent)", fontSize: 27, lineHeight: 1.25, fontWeight: 700 }}>“I can help with weather questions.”</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 455, top: 280, width: 620, height: 605, padding: "25px", boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 25, top: 48, width: 570, height: 180, padding: "20px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 12, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>SYSTEM PROMPT · HIGHER PRIORITY</div>
          <div style={{ marginTop: 10, fontSize: 29, lineHeight: 1.25, fontWeight: 700 }}>“You are a weather assistant.<br />Answer weather questions only.”</div>
        </div>
        <div style={{ position: "absolute", left: 25, top: 250, width: 570, height: 125, padding: "20px", boxSizing: "border-box", borderRadius: 12, background: "var(--panel)", color: "var(--text)", opacity: appear(1.7) }}>
          <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>USER REQUEST</div>
          <div style={{ marginTop: 8, fontSize: 29, fontWeight: 700 }}>“What's your favorite movie?”</div>
        </div>
        <div style={{ position: "absolute", left: 25, top: 400, width: 570, height: 125, padding: "20px", boxSizing: "border-box", borderRadius: 12, border: "1px solid var(--accent)", background: "var(--inset)", opacity: appear(6.1) }}>
          <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>MODEL REPLY · RECEIVED</div>
          <div style={{ marginTop: 8, fontSize: 27, lineHeight: 1.2, fontWeight: 700 }}>“I can help with weather questions.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 365, width: 310, height: 520, padding: "26px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 22, color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 1, opacity: appear(5.1) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 10, color: "var(--accent)", fontSize: 29, lineHeight: 1.28, fontWeight: 700, opacity: appear(5.1) }}>“I can help with weather questions.”</div>
      </div>

      <div style={{ position: "absolute", left: 1081, top: 425, width: 101, textAlign: "center", color: "var(--muted)", fontSize: 14, lineHeight: 1.2, fontWeight: 700, opacity: appear(2.7) }}>SYSTEM PROMPT<br />+ REQUEST</div>
      <div style={{ position: "absolute", left: 1081, top: 512, width: 101, textAlign: "center", color: "var(--muted)", fontSize: 14, lineHeight: 1.2, fontWeight: 700, opacity: appear(5.2) }}>MODEL REPLY<br />TO HARNESS</div>
      <FlowArrow x1={412} y1={484} x2={450} y2={484} timings={[[1.7, 2.2]]} />
      <FlowArrow x1={1082} y1={484} x2={1182} y2={484} timings={[[2.7, 3.8]]} />
      <FlowArrow x1={1182} y1={555} x2={1082} y2={555} timings={[[5.2, 6.1]]} />
      <FlowArrow x1={450} y1={620} x2={412} y2={620} timings={[[6.5, 7.2]]} />

    </>
  );
};

export const SystemPromptSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">System Prompt</div>
    <SystemPromptFlow />
  </AbsoluteFill>
);
