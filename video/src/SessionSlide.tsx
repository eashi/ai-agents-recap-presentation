import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const SessionFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 330, width: 300, height: 500, padding: 20, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 18, top: 71, width: 260, height: 131, padding: "14px 15px", boxSizing: "border-box", borderRadius: 10, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 1 · EARLIER</div>
          <div style={{ marginTop: 9, fontSize: 21, lineHeight: 1.2, fontWeight: 700 }}>“I'm visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 231, width: 260, height: 116, padding: "14px 15px", boxSizing: "border-box", border: "1px solid var(--border)", borderRadius: 10, opacity: appear(3.15) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 2 · LATER</div>
          <div style={{ marginTop: 9, fontSize: 21, lineHeight: 1.2, fontWeight: 700 }}>“What should I pack?”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 372, width: 260, height: 92, padding: "13px 15px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 10, opacity: appear(7.05) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>REPLY</div>
          <div style={{ marginTop: 7, color: "var(--accent)", fontSize: 18, lineHeight: 1.2, fontWeight: 700 }}>“Pack layers and a rain jacket.”</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 470, top: 330, width: 640, height: 500, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>SESSION · trip-42</div>
        <div style={{ position: "absolute", right: 20, top: 17, color: "var(--muted)", fontSize: 13, fontWeight: 700 }}>EXAMPLE ID</div>
        <div style={{ position: "absolute", left: 20, top: 73, width: 600, height: 132, padding: "14px 16px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 10, background: "var(--inset)", opacity: appear(0.9) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 1 · HISTORY</div>
          <div style={{ marginTop: 9, fontSize: 17, fontWeight: 700 }}>User: “I'm visiting Oslo next week.”</div>
          <div style={{ marginTop: 7, color: "var(--muted)", fontSize: 16, opacity: appear(2.3) }}>Assistant: “I can help you plan your trip.”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 222, width: 600, height: 78, padding: "12px 16px", boxSizing: "border-box", borderRadius: 10, background: "var(--inset)", opacity: appear(2.6) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>DETAIL AVAILABLE IN THIS SESSION</div>
          <div style={{ marginTop: 7, fontSize: 18, fontWeight: 700 }}>Destination: Oslo · Timing: next week</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 318, width: 600, height: 131, padding: "14px 16px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 10, background: "var(--inset)", opacity: appear(4.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 2 · CONTEXT SELECTED FOR THIS REQUEST</div>
          <div style={{ marginTop: 8, fontSize: 16, lineHeight: 1.3, fontWeight: 700 }}>Current: “What should I pack?”</div>
          <div style={{ marginTop: 6, color: "var(--muted)", fontSize: 15 }}>Relevant history: “I'm visiting Oslo next week.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1180, top: 330, width: 320, height: 500, padding: 20, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 18, top: 71, width: 280, height: 70, padding: "9px 12px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(1.3) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>INPUT 1 · FIRST TURN</div>
          <div style={{ marginTop: 5, fontSize: 15, lineHeight: 1.2, fontWeight: 700 }}>“I'm visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 149, width: 280, height: 70, padding: "9px 12px", boxSizing: "border-box", border: "1px solid var(--border)", borderRadius: 9, opacity: appear(2.05) }}>
          <div style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 1</div>
          <div style={{ marginTop: 5, color: "var(--accent)", fontSize: 15, lineHeight: 1.2, fontWeight: 700 }}>“I can help plan your trip.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 226, width: 280, height: 130, padding: "9px 12px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(4.8) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>INPUT 2 · CURRENT + RELEVANT CONTEXT</div>
          <div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.2, fontWeight: 700 }}>“What should I pack?”</div>
          <div style={{ marginTop: 5, color: "var(--muted)", fontSize: 14, lineHeight: 1.2 }}>“I'm visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 363, width: 280, height: 107, padding: "9px 12px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(6.1) }}>
          <div style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 2 · EXAMPLE</div>
          <div style={{ marginTop: 6, color: "var(--accent)", fontSize: 18, lineHeight: 1.2, fontWeight: 700 }}>“Pack layers and a rain jacket.”</div>
        </div>
      </div>

      <FlowArrow x1={400} y1={446} x2={470} y2={446} timings={[[0.65, 1.2]]} />
      <FlowArrow x1={1110} y1={438} x2={1180} y2={438} timings={[[1.25, 1.8]]} />
      <FlowArrow x1={1180} y1={514} x2={1110} y2={514} timings={[[2.05, 2.6]]} />
      <FlowArrow x1={1110} y1={621} x2={1180} y2={621} timings={[[4.65, 5.2]]} />
      <FlowArrow x1={1180} y1={732} x2={1110} y2={732} timings={[[6.45, 7]]} />
      <FlowArrow x1={400} y1={638} x2={470} y2={638} timings={[[3.45, 4]]} />
      <FlowArrow x1={470} y1={747} x2={400} y2={747} timings={[[7, 7.55]]} />

    </>
  );
};

export const SessionSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 09
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Session</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>A session groups related turns and can carry context forward.</div>
    <SessionFlow />
  </AbsoluteFill>
);
