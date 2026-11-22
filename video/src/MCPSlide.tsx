import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const MCPFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [(start + 1.2) * fps, (start + 1.55) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const authProgress = interpolate(frame, [0.6 * fps, 1.08 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const authOpacity = frame <= 1.2 * fps ? 1 : 0;
  const authInitiated = interpolate(frame, [0.05 * fps, 0.2 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const authPrompted = interpolate(frame, [0.3 * fps, 0.45 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 1130, top: 515, width: 370, height: 315, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 18, top: 52, width: 330, height: 56, padding: "6px 9px", boxSizing: "border-box", borderRadius: 8, background: "var(--inset)", opacity: appear(1.3) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 1 · FULL · TOOLS INCLUDED</div>
          <div style={{ marginTop: 2, fontSize: 13, fontWeight: 700 }}>User: “Find a free room at 2pm.”</div>
          <div style={{ marginTop: 2, color: "var(--muted)", fontSize: 12, fontWeight: 700 }}>Tools: find_room · check_availability</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 112, width: 330, height: 36, padding: "6px 9px", boxSizing: "border-box", borderRadius: 8, border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, opacity: appear(2.55) }}>
          <div style={{ width: 78, flexShrink: 0, color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 1</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 14, fontWeight: 700 }}>find_room({`{`} time: "2pm" {`}`})</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 153, width: 330, height: 96, padding: "7px 9px", boxSizing: "border-box", borderRadius: 8, background: "var(--inset)", opacity: appear(4.65) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 2 · FULL HISTORY + TOOLS</div>
          <div style={{ marginTop: 3, whiteSpace: "pre-line", fontSize: 13, lineHeight: 1.2, fontWeight: 700 }}>{`User: “Find a free room at 2pm.”
Assistant tool call: find_room({time: "2pm"})
Tool result: Cedar room · available
Tools: find_room · check_availability`}</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 259, width: 330, height: 40, padding: "6px 9px", boxSizing: "border-box", borderRadius: 8, border: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10, opacity: appear(5.75) }}>
          <div style={{ width: 78, flexShrink: 0, color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 2</div>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700 }}>Cedar room is free.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 565, width: 260, height: 265, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 16, top: 48, width: 224, height: 78, padding: "11px 12px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(1.3) }}>
          <div style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.8 }}>REQUEST</div>
          <div style={{ marginTop: 6, fontSize: 19, lineHeight: 1.2, fontWeight: 700 }}>“Find a free room at 2pm.”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 150, width: 224, height: 70, padding: "10px 12px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(6.75) }}>
          <div style={{ color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.8 }}>REPLY</div>
          <div style={{ marginTop: 5, color: "var(--accent)", fontSize: 19, fontWeight: 700 }}>“Cedar room is free.”</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 425, top: 565, width: 655, height: 265, padding: 18, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>HARNESS / APP</div>
        <div style={{ position: "absolute", right: 18, top: 16, padding: "5px 8px", borderRadius: 6, background: "var(--inset)", color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>MCP CLIENT</div>
        <div style={{ position: "absolute", left: 18, top: 49, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: authOpacity * authInitiated }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>INITIATE AUTH</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Harness starts authentication → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 91, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: authOpacity * authPrompted }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>PROMPT USER</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Harness asks user to authenticate</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 49, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: appear(0.05) }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>1 · DISCOVER TOOLS</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>list_tools → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 91, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: appear(1.35) }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>2 · SEND REQUEST + TOOLS</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>User question + available tools → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 133, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: appear(2.95) }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>3 · RUN TOOL CALL</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 16, fontWeight: 700 }}>find_room(...) → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 175, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: appear(4.5) }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>4 · RESEND HISTORY + TOOLS</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Conversation so far + tools → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 217, width: 619, height: 36, display: "flex", alignItems: "center", padding: "0 10px", borderRadius: 7, background: "var(--inset)", opacity: appear(6.65) }}>
          <div style={{ width: 220, color: "var(--accent)", fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>5 · RELAY ANSWER</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Model reply → User</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 590, top: 280, width: 330, height: 235, padding: 16, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 13, fontWeight: 700, letterSpacing: 1.2 }}>THIRD-PARTY</div>
        <div style={{ marginTop: 4, color: "var(--text)", fontSize: 26, fontWeight: 700 }}>MCP server</div>
        <div style={{ marginTop: 3, color: "var(--muted)", fontSize: 15, fontWeight: 700 }}>WORKSPACE</div>
        <div style={{ position: "absolute", left: 18, top: 91, color: "var(--muted)", fontSize: 12, fontWeight: 700, letterSpacing: 0.8 }}>EXPOSED TOOLS</div>
        <div style={{ position: "absolute", left: 18, top: 110, padding: "6px 10px", borderRadius: 8, background: "var(--inset)", color: "var(--accent)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.7) }}>find_room</div>
        <div style={{ position: "absolute", left: 18, top: 143, padding: "6px 10px", borderRadius: 8, background: "var(--inset)", color: "var(--accent)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.7) }}>check_availability</div>
        <div style={{ position: "absolute", left: 18, top: 177, width: 290, height: 28, padding: "6px 10px", boxSizing: "border-box", borderRadius: 8, background: "var(--slide)", color: "var(--muted)", fontSize: 14, fontWeight: 700, opacity: appear(3.65) }}>Runs the requested tool</div>
        <div style={{ position: "absolute", left: 18, top: 212, width: 290, color: "var(--accent)", fontSize: 14, fontWeight: 700, opacity: appear(4.05) }}>RESULT · Cedar room available</div>
      </div>

      <div style={{ opacity: authOpacity }}>
        <FlowArrow x1={720} y1={565} x2={720} y2={515} timings={[[0.05, 0.25]]} />
        <FlowArrow x1={425} y1={660} x2={360} y2={660} timings={[[0.3, 0.5]]} />
      </div>
      <svg aria-hidden="true" style={{ position: "absolute", left: 222, top: 422, opacity: authOpacity, pointerEvents: "none" }} width={376} height={151}>
        <path d="M 8 143 V 8 H 368" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - authProgress} fill="none" stroke="var(--accent)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 358 2 L 368 8 L 358 14" fill="none" stroke="var(--accent)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(authProgress, [0.9, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </svg>
      <div style={{ position: "absolute", left: 270, top: 407, padding: "3px 8px", borderRadius: 5, background: "var(--subtle)", color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.4, opacity: authOpacity * Math.min(1, authProgress * 3) }}>USER AUTHENTICATES · WHEN REQUIRED</div>

      <FlowArrow x1={360} y1={652} x2={425} y2={652} timings={[[2.5, 2.8]]} />
      <FlowArrow x1={425} y1={750} x2={360} y2={750} timings={[[7.95, 8.25]]} />
      <FlowArrow x1={720} y1={565} x2={720} y2={515} timings={[[1.35, 1.75], [4.2, 4.5]]} />
      <FlowArrow x1={790} y1={515} x2={790} y2={565} timings={[[1.85, 2.2], [5.2, 5.55]]} />
      <FlowArrow x1={1080} y1={610} x2={1130} y2={610} timings={[[2.75, 3.1], [5.95, 6.3]]} />
      <FlowArrow x1={1130} y1={700} x2={1080} y2={700} timings={[[4.05, 4.4], [7.15, 7.5]]} />

    </>
  );
};

export const MCPSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 08
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>MCP</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>The Harness discovers MCP tools, then shares them with the Model.</div>
    <MCPFlow />
  </AbsoluteFill>
);
