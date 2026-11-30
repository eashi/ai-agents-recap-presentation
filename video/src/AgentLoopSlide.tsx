import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const label = (color: string, size = 12): React.CSSProperties => ({ color, fontSize: size, fontWeight: 700, letterSpacing: 0.7 });
const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const AgentLoopFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const round = (top: number, start: number, title: string, result: string, note: string, passed = false) => (
    <div style={{ position: "absolute", left: 23, top, width: 519, height: 150, padding: "13px 16px", boxSizing: "border-box", border: `${passed ? 2 : 1}px solid var(--accent)`, borderRadius: 11, background: "var(--inset)", opacity: appear(start) }}>
      <div style={label("var(--accent)", 13)}>{title}</div>
      <div style={{ marginTop: 9, color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TEST RUNNER · EXPECT ≈6.2 mi</div>
      <div style={{ marginTop: 3, color: passed ? "var(--accent)" : "var(--text)", fontSize: 20, fontWeight: 700 }}>{result}</div>
      <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 14, fontWeight: 700 }}>{note}</div>
    </div>
  );

  const call = (top: number, title: string, input: string, output: string, inStart: number, outStart: number, end?: number) => (
    <div style={{ position: "absolute", left: 20, top, width: 396, height: 158, padding: "10px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(inStart) * (end === undefined ? 1 : 1 - appear(end)) }}>
      <div style={label("var(--accent)", 18)}>{title}</div>
      <div style={{ marginTop: 4, color: "var(--muted)", fontSize: 15, fontWeight: 700, letterSpacing: 0.7 }}>IN</div>
      <div style={{ fontSize: 18, lineHeight: 1.2, fontWeight: 700 }}>{input}</div>
      <div style={{ opacity: appear(outStart) }}>
        <div style={{ marginTop: 4, color: "var(--muted)", fontSize: 15, fontWeight: 700, letterSpacing: 0.7 }}>OUT</div>
        <div style={{ color: "var(--accent)", fontFamily: mono, fontSize: 20, fontWeight: 700 }}>{output}</div>
      </div>
    </div>
  );

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 305, width: 300, height: 570, padding: 22, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 20, top: 66, width: 256, height: 145, padding: 16, boxSizing: "border-box", borderRadius: 11, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>REQUEST</div>
          <div style={{ marginTop: 10, fontSize: 21, lineHeight: 1.25, fontWeight: 700 }}>“Write a km-to-miles converter. Check 10 km.”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 330, width: 256, height: 200, padding: 16, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 11, opacity: appear(8.6) }}>
          <div style={{ color: "var(--muted)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>RESULT</div>
          <div style={{ marginTop: 11, color: "var(--accent)", fontFamily: mono, fontSize: 21, lineHeight: 1.3, fontWeight: 700 }}>miles = km × 0.62</div>
          <div style={{ marginTop: 8, fontSize: 16, fontWeight: 700 }}>Test passed.</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 485, top: 305, width: 565, height: 570, padding: 23, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 1.5 }}>HARNESS · TEST RUNNER KEEPS THE LOOP</div>
        {round(56, 2.7, "ROUND 1 · RUN THE TEST", "10 km → 16.0 mi · FAIL", "Result goes back to the model.")}
        {round(218, 5.3, "ROUND 2 · SAME TEST", "10 km → 6.0 mi · FAIL", "Feedback goes back again.")}
        {round(380, 7.6, "ROUND 3 · SAME TEST", "10 km → 6.2 mi · PASS", "Pass ends the loop; return the result.", true)}
      </div>

      <div style={{ position: "absolute", left: 1130, top: 305, width: 440, height: 570, padding: 20, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        {call(56, "CALL 1 · FIRST TRY", "Task: km → miles, check 10 km", "miles = km × 1.6", 1.7, 2.2, 3.2)}
        {call(218, "CALL 2 · REVISE", "Task + try 1 + test feedback: got 16.0, expected ≈6.2", "miles = km × 0.60", 4, 4.8, 5.75)}
        {call(380, "CALL 3 · ADJUST AGAIN", "Task + tries 1–2 + feedback: got 6.0, expected ≈6.2", "miles = km × 0.62", 6.5, 7.1)}
      </div>

      <FlowArrow x1={400} y1={413} x2={485} y2={413} timings={[[0.45, 1]]} />
      <FlowArrow x1={1050} y1={410} x2={1130} y2={410} timings={[[1.2, 1.7]]} end={3.2} />
      <FlowArrow x1={1130} y1={470} x2={1050} y2={470} timings={[[2.2, 2.7]]} end={3.2} />
      <FlowArrow x1={1050} y1={572} x2={1130} y2={572} timings={[[3.55, 4]]} end={5.75} />
      <FlowArrow x1={1130} y1={632} x2={1050} y2={632} timings={[[4.8, 5.3]]} end={5.75} />
      <FlowArrow x1={1050} y1={734} x2={1130} y2={734} timings={[[6.1, 6.5]]} />
      <FlowArrow x1={1130} y1={794} x2={1050} y2={794} timings={[[7.1, 7.6]]} />
      <FlowArrow x1={485} y1={760} x2={400} y2={760} timings={[[8.1, 8.6]]} />
    </>
  );
};

export const AgentLoopSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Agent Loop</div>
    <AgentLoopFlow />
  </AbsoluteFill>
);
