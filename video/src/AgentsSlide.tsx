import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const AgentFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 358, width: 220, height: 430, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>USER</div>
        <div style={{ position: "absolute", left: 16, top: 64, width: 184, height: 158, padding: "14px 15px", boxSizing: "border-box", borderRadius: 10, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>REQUEST</div>
          <div style={{ marginTop: 9, fontSize: 20, lineHeight: 1.25, fontWeight: 700 }}>“Plan an Oslo weekend. I like walking.”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 242, width: 184, height: 160, padding: "14px 15px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 10, opacity: appear(7.05) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>EXAMPLE PLAN</div>
          <div style={{ marginTop: 9, color: "var(--accent)", fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>Walk on the clearer day; keep indoor plans for rain.</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 380, top: 306, width: 560, height: 510, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 1.5 }}>AGENT 1 · TRIP PLANNER</div>
        <div style={{ position: "absolute", left: 20, top: 68, width: 520, height: 66, padding: "10px 13px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(0.85) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>ROLE</div>
          <div style={{ marginTop: 5, fontSize: 17, fontWeight: 700 }}>Plan a short city break</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 143, width: 520, height: 77, padding: "10px 13px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(1.2) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>INSTRUCTIONS</div>
          <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700 }}>Make a concise itinerary; adapt it to the weather.</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 229, width: 520, height: 68, padding: "10px 13px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(1.55) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>CONTEXT</div>
          <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700 }}>Oslo · Jun 12–14 · prefers walking</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 307, width: 520, height: 59, padding: "8px 13px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", display: "flex", alignItems: "center", gap: 8, opacity: appear(1.9) }}>
          <div style={{ marginRight: 4, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TOOLS</div>
          <div style={{ padding: "7px 10px", borderRadius: 6, background: "var(--inset)", fontSize: 14, fontWeight: 700 }}>Map</div>
          <div style={{ padding: "7px 10px", borderRadius: 6, background: "var(--inset)", fontSize: 14, fontWeight: 700 }}>Itinerary builder</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 374, width: 520, height: 110, padding: "12px 14px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(2.1) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>DELEGATE TO WEATHER SCOUT</div>
          <div style={{ marginTop: 7, fontSize: 15, lineHeight: 1.25, fontWeight: 700 }}>“Check Oslo, Jun 12–14. Send back rainy and clear periods.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1010, top: 335, width: 490, height: 468, padding: 19, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 1.2 }}>AGENT 2 · WEATHER SCOUT</div>
        <div style={{ position: "absolute", left: 18, top: 68, width: 450, height: 61, padding: "9px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(2.65) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>ROLE</div>
          <div style={{ marginTop: 4, fontSize: 16, fontWeight: 700 }}>Summarize the local forecast</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 138, width: 450, height: 68, padding: "9px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(2.95) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>INSTRUCTIONS</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Report likely rain and clear periods.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 215, width: 450, height: 68, padding: "9px 13px", boxSizing: "border-box", border: "1px solid var(--border)", borderRadius: 9, opacity: appear(3.35) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>CONTEXT SENT FOR THIS TASK</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Oslo · Jun 12–14</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 293, width: 450, height: 56, padding: "8px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", display: "flex", alignItems: "center", gap: 10, opacity: appear(3.75) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TOOL</div>
          <div style={{ fontSize: 15, fontWeight: 700 }}>Forecast service</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 358, width: 450, height: 82, padding: "11px 13px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(5.15) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>EXAMPLE RESULT</div>
          <div style={{ marginTop: 6, color: "var(--accent)", fontSize: 17, fontWeight: 700 }}>Rain Fri · clearer Sat</div>
        </div>
      </div>

      <FlowArrow x1={320} y1={500} x2={380} y2={500} timings={[[0.65, 1.2]]} />
      <FlowArrow x1={940} y1={715} x2={1010} y2={715} timings={[[2.35, 2.95]]} />
      <FlowArrow x1={1010} y1={768} x2={940} y2={768} timings={[[5.8, 6.4]]} />
      <FlowArrow x1={380} y1={715} x2={320} y2={715} timings={[[6.75, 7.35]]} />

    </>
  );
};

export const AgentsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 10
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Agents</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>An agent brings role, instructions, tools, and context to a task.</div>
    <AgentFlow />
  </AbsoluteFill>
);
