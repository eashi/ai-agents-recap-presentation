import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const label = (color: string, size = 12): React.CSSProperties => ({ color, fontSize: size, fontWeight: 700, letterSpacing: 0.7 });

const AgentFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const config = (left: number, top: number, name: string, start: number, children: React.ReactNode) => (
    <div style={{ position: "absolute", left, top, width: 256, height: 60, padding: "8px 13px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(start) }}>
      <div style={label("var(--accent)")}>{name}</div>
      {children}
    </div>
  );

  const call = (top: number, height: number, title: string, input: string, output: string, inStart: number, outStart: number, end?: number, note?: string) => (
    <div style={{ position: "absolute", left: 20, top, width: 326, height, padding: "12px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(inStart) * (end === undefined ? 1 : 1 - appear(end)) }}>
      <div style={label("var(--accent)", 13)}>{title}</div>
      <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>IN</div>
      <div style={{ fontSize: 15, lineHeight: 1.2, fontWeight: 700 }}>{input}</div>
      {note && <div style={{ marginTop: 3, color: "var(--muted)", fontSize: 13, fontWeight: 700 }}>{note}</div>}
      <div style={{ opacity: appear(outStart) }}>
        <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>OUT</div>
        <div style={{ color: "var(--accent)", fontSize: 16, lineHeight: 1.2, fontWeight: 700 }}>{output}</div>
      </div>
    </div>
  );

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 305, width: 300, height: 570, padding: 22, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 20, top: 66, width: 256, height: 145, padding: 16, boxSizing: "border-box", borderRadius: 11, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>REQUEST</div>
          <div style={{ marginTop: 10, fontSize: 22, lineHeight: 1.25, fontWeight: 700 }}>“Plan an Oslo weekend. I like walking.”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 330, width: 256, height: 200, padding: 16, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 11, opacity: appear(10.5) }}>
          <div style={{ color: "var(--muted)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>EXAMPLE PLAN</div>
          <div style={{ marginTop: 11, color: "var(--accent)", fontSize: 22, lineHeight: 1.3, fontWeight: 700 }}>Walk on the clearer day; keep indoor plans for rain.</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 485, top: 305, width: 565, height: 570, padding: 23, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700, letterSpacing: 1.5 }}>AGENT · TRIP PLANNER</div>
        {config(23, 56, "ROLE", 0.8, <div style={{ marginTop: 3, fontSize: 15, fontWeight: 700 }}>Plan a short city break</div>)}
        {config(286, 56, "INSTRUCTIONS", 1, <div style={{ marginTop: 3, fontSize: 15, fontWeight: 700 }}>Concise; adapt to weather</div>)}
        {config(23, 122, "CONTEXT", 1.2, <div style={{ marginTop: 3, fontSize: 15, fontWeight: 700 }}>Oslo · Jun 12–14 · walking</div>)}
        {config(286, 122, "TOOLS", 1.4, (
          <div style={{ marginTop: 4, display: "flex", gap: 6 }}>
            <span style={{ padding: "2px 8px", borderRadius: 5, background: "var(--panel)", fontSize: 13, fontWeight: 700 }}>Map</span>
            <span style={{ padding: "2px 8px", borderRadius: 5, background: "var(--panel)", fontSize: 13, fontWeight: 700 }}>Itinerary builder</span>
          </div>
        ))}

        <div style={{ position: "absolute", left: 23, top: 194, width: 519, height: 270, boxSizing: "border-box", border: "2px dashed var(--accent)", borderRadius: 14, background: "var(--panel)", opacity: appear(3.8) }}>
          <div style={{ position: "absolute", left: 14, top: 10, ...label("var(--accent)", 14) }}>SUB-AGENT · WEATHER SCOUT</div>
          <div style={{ position: "absolute", right: 14, top: 11, ...label("var(--muted)") }}>SEPARATE CONTEXT</div>
          <div style={{ position: "absolute", left: 14, top: 34, width: 487, height: 56, padding: "8px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)" }}>
            <div style={label("var(--accent)")}>TASK FROM TRIP PLANNER</div>
            <div style={{ marginTop: 3, fontSize: 14, fontWeight: 700 }}>“Check Oslo, Jun 12–14. Report rain and clear periods.”</div>
          </div>
          <div style={{ position: "absolute", left: 14, top: 98, width: 238, height: 50, padding: "8px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(4.1) }}>
            <div style={label("var(--accent)")}>ROLE</div>
            <div style={{ marginTop: 3, fontSize: 14, fontWeight: 700 }}>Summarize the forecast</div>
          </div>
          <div style={{ position: "absolute", left: 263, top: 98, width: 238, height: 50, padding: "8px 13px", boxSizing: "border-box", border: "1px solid var(--border)", borderRadius: 9, opacity: appear(4.3) }}>
            <div style={label("var(--muted)")}>CONTEXT SENT</div>
            <div style={{ marginTop: 3, fontSize: 14, fontWeight: 700 }}>Oslo · Jun 12–14 only</div>
          </div>
          <div style={{ position: "absolute", left: 14, top: 156, width: 487, height: 40, padding: "0 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", display: "flex", alignItems: "center", gap: 10, opacity: appear(4.5) }}>
            <div style={label("var(--accent)")}>TOOL</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Forecast service</div>
          </div>
          <div style={{ position: "absolute", left: 14, top: 206, width: 487, height: 52, padding: "8px 13px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(6.9) }}>
            <div style={label("var(--muted)")}>RESULT → TRIP PLANNER</div>
            <div style={{ marginTop: 3, color: "var(--accent)", fontSize: 16, fontWeight: 700 }}>Rain Fri · clearer Sat</div>
          </div>
        </div>

        <div style={{ position: "absolute", left: 23, top: 476, width: 519, height: 71, padding: "9px 14px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(7) }}>
          <div style={label("var(--accent)")}>TRIP PLANNER · COMBINE WITH ITS OWN CONTEXT</div>
          <div style={{ position: "relative" }}>
            <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700, opacity: 1 - appear(9.4) }}>Context + forecast → ask the model</div>
            <div style={{ position: "absolute", left: 0, top: 0, marginTop: 5, color: "var(--accent)", fontSize: 16, fontWeight: 700, opacity: appear(9.4) }}>Walk Saturday; indoor plans Friday</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1130, top: 305, width: 370, height: 570, padding: 20, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        {call(56, 126, "CALL 1 · TRIP PLANNER", "Request + context + tools", "Delegate the weather check", 2.4, 3, 4.65)}
        {call(200, 196, "CALL 2 · WEATHER SCOUT", "Task + Oslo · Jun 12–14 only", "Rain Fri · clearer Sat", 5.5, 6.1, 7.3, "Planner’s other context is not included")}
        {call(412, 144, "CALL 3 · TRIP PLANNER", "Request + context + forecast", "Walk Sat; indoor plans for rain Fri", 8, 8.6)}
      </div>

      <FlowArrow x1={400} y1={413} x2={485} y2={413} timings={[[0.65, 1.2]]} />
      <FlowArrow x1={1050} y1={395} x2={1130} y2={395} timings={[[1.9, 2.4]]} end={4.65} />
      <FlowArrow x1={1130} y1={455} x2={1050} y2={455} timings={[[3.3, 3.8]]} end={4.65} />
      <FlowArrow x1={1050} y1={548} x2={1130} y2={548} timings={[[5, 5.5]]} end={7.3} />
      <FlowArrow x1={1130} y1={680} x2={1050} y2={680} timings={[[6.4, 6.9]]} end={7.3} />
      <FlowArrow x1={1050} y1={792} x2={1130} y2={792} timings={[[7.65, 8]]} />
      <FlowArrow x1={1130} y1={835} x2={1050} y2={835} timings={[[8.9, 9.4]]} />
      <FlowArrow x1={485} y1={816} x2={400} y2={816} timings={[[10, 10.5]]} />
    </>
  );
};

export const AgentsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Agents</div>
    <AgentFlow />
  </AbsoluteFill>
);
