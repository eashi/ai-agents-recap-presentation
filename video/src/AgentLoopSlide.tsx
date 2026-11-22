import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const AgentLoopFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 80, top: 380, width: 270, height: 190, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>TASK</div>
        <div style={{ position: "absolute", left: 16, top: 55, width: 234, height: 112, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>USER REQUEST</div>
          <div style={{ marginTop: 7, fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>“Write a km-to-miles converter. Check 10 km.”</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 400, top: 310, width: 610, height: 510, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 1.4 }}>AGENT · CHOOSE, THEN ADJUST</div>
        <div style={{ position: "absolute", left: 20, top: 65, width: 570, height: 120, padding: "12px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(0.8) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 1 · FIRST TRY</div>
          <div style={{ marginTop: 8, fontSize: 21, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 1.6</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 205, width: 570, height: 120, padding: "12px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(2.85) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 2 · REVISE FROM THE FEEDBACK</div>
          <div style={{ marginTop: 8, fontSize: 21, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 0.60</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 345, width: 570, height: 120, padding: "12px 15px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(5.15) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 3 · ADJUST AGAIN</div>
          <div style={{ marginTop: 8, fontSize: 21, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 0.62</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1100, top: 310, width: 400, height: 510, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 1.1 }}>HARNESS · TEST RUNNER</div>
        <div style={{ position: "absolute", left: 18, top: 65, width: 360, height: 120, padding: "12px 14px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(1.55) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 1 · EXPECT ≈6.2 mi</div>
          <div style={{ marginTop: 8, fontSize: 18, fontWeight: 700 }}>10 km → 16.0 mi · FAIL</div>
          <div style={{ marginTop: 5, color: "var(--muted)", fontSize: 14, fontWeight: 700 }}>Feedback goes back to the agent.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 205, width: 360, height: 120, padding: "12px 14px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(3.65) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 2 · SAME TEST</div>
          <div style={{ marginTop: 8, fontSize: 18, fontWeight: 700 }}>10 km → 6.0 mi · FAIL</div>
          <div style={{ marginTop: 5, color: "var(--muted)", fontSize: 14, fontWeight: 700 }}>Revise and run it again.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 345, width: 360, height: 120, padding: "12px 14px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(6.05) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 3 · SAME TEST</div>
          <div style={{ marginTop: 8, color: "var(--accent)", fontSize: 18, fontWeight: 700 }}>10 km → 6.2 mi · PASS</div>
          <div style={{ marginTop: 5, color: "var(--muted)", fontSize: 14, fontWeight: 700 }}>The result returns to the agent.</div>
        </div>
      </div>

      <FlowArrow x1={350} y1={451} x2={400} y2={451} timings={[[0.45, 1]]} />
      <FlowArrow x1={1010} y1={435} x2={1100} y2={435} timings={[[1.2, 1.7]]} />
      <FlowArrow x1={1100} y1={475} x2={1010} y2={475} timings={[[2.15, 2.65]]} />
      <FlowArrow x1={1010} y1={575} x2={1100} y2={575} timings={[[3.25, 3.75]]} />
      <FlowArrow x1={1100} y1={615} x2={1010} y2={615} timings={[[4.25, 4.75]]} />
      <FlowArrow x1={1010} y1={715} x2={1100} y2={715} timings={[[5.55, 6.05]]} />
      <FlowArrow x1={1100} y1={755} x2={1010} y2={755} timings={[[6.75, 7.25]]} />

    </>
  );
};

export const AgentLoopSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 11
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Agent Loop</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>Try, check the result, adjust, and repeat.</div>
    <AgentLoopFlow />
  </AbsoluteFill>
);
