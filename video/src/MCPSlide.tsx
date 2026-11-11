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
      <div style={{ position: "absolute", left: 565, top: 280, width: 450, height: 255, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 18, top: 52, width: 410, height: 46, padding: "4px 8px", boxSizing: "border-box", borderRadius: 8, background: "#edf4f1", opacity: appear(1.3) }}>
          <div style={{ color: "#006b62", fontSize: 10, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 1 · FULL · TOOLS INCLUDED</div>
          <div style={{ marginTop: 1, fontSize: 12, fontWeight: 700 }}>User: “Find a free room at 2pm.”</div>
          <div style={{ marginTop: 1, color: "#425a69", fontSize: 11, fontWeight: 700 }}>Tools: find_room · check_availability</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 101, width: 410, height: 29, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #c6d4d0", display: "flex", alignItems: "center", gap: 10, opacity: appear(2.55) }}>
          <div style={{ width: 78, flexShrink: 0, color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 1</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 13, fontWeight: 700 }}>find_room({`{`} time: "2pm" {`}`})</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 134, width: 410, height: 82, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, background: "#edf4f1", opacity: appear(4.65) }}>
          <div style={{ color: "#006b62", fontSize: 10, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 2 · FULL HISTORY + TOOLS</div>
          <div style={{ marginTop: 2, whiteSpace: "pre-line", fontSize: 11, lineHeight: 1.1, fontWeight: 700 }}>{`User: “Find a free room at 2pm.”
Assistant tool call: find_room({time: "2pm"})
Tool result: Cedar room · available
Tools: find_room · check_availability`}</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 219, width: 410, height: 29, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #c6d4d0", display: "flex", alignItems: "center", gap: 10, opacity: appear(5.75) }}>
          <div style={{ width: 78, flexShrink: 0, color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 2</div>
          <div style={{ color: "#006b62", fontSize: 13, fontWeight: 700 }}>Cedar room is free.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 565, width: 260, height: 185, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 16, top: 48, width: 224, height: 56, padding: "9px 10px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(1.3) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>REQUEST</div>
          <div style={{ marginTop: 4, fontSize: 17, lineHeight: 1.15, fontWeight: 700 }}>“Find a free room at 2pm.”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 115, width: 224, height: 52, padding: "8px 10px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(6.75) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>REPLY</div>
          <div style={{ marginTop: 3, color: "#006b62", fontSize: 17, fontWeight: 700 }}>“Cedar room is free.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 425, top: 565, width: 655, height: 205, padding: 18, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>HARNESS / APP</div>
        <div style={{ position: "absolute", right: 18, top: 16, padding: "5px 8px", borderRadius: 6, background: "#1c2b33", color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>MCP CLIENT</div>
        <div style={{ position: "absolute", left: 18, top: 49, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: authOpacity * authInitiated }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>INITIATE AUTH</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Harness starts authentication → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 80, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: authOpacity * authPrompted }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>PROMPT USER</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Harness asks user to authenticate</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 49, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(0.05) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>1 · DISCOVER TOOLS</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>list_tools → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 80, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(1.35) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>2 · SEND REQUEST + TOOLS</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>User question + available tools → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 111, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(2.95) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>3 · RUN TOOL CALL</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 14, fontWeight: 700 }}>find_room(...) → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 142, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(4.5) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>4 · RESEND HISTORY + TOOLS</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Conversation so far + tools → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 173, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(6.65) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>5 · RELAY ANSWER</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Model reply → User</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1170, top: 420, width: 330, height: 330, padding: 20, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 13, fontWeight: 700, letterSpacing: 1.2 }}>THIRD-PARTY</div>
        <div style={{ marginTop: 4, color: "#172a3a", fontSize: 26, fontWeight: 700 }}>MCP server</div>
        <div style={{ marginTop: 3, color: "#425a69", fontSize: 15, fontWeight: 700 }}>WORKSPACE</div>
        <div style={{ position: "absolute", left: 18, top: 93, color: "#425a69", fontSize: 12, fontWeight: 700, letterSpacing: 0.8 }}>EXPOSED TOOLS</div>
        <div style={{ position: "absolute", left: 18, top: 119, padding: "8px 10px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.7) }}>find_room</div>
        <div style={{ position: "absolute", left: 18, top: 163, padding: "8px 10px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.7) }}>check_availability</div>
        <div style={{ position: "absolute", left: 18, top: 212, width: 290, height: 45, padding: "11px 10px", boxSizing: "border-box", borderRadius: 8, background: "#f6f7f2", color: "#425a69", fontSize: 14, fontWeight: 700, opacity: appear(3.65) }}>Runs the requested tool</div>
        <div style={{ position: "absolute", left: 18, top: 266, width: 290, color: "#006b62", fontSize: 14, fontWeight: 700, opacity: appear(4.05) }}>RESULT · Cedar room available</div>
      </div>

      <div style={{ opacity: authOpacity }}>
        <FlowArrow x1={1080} y1={645} x2={1170} y2={645} timings={[[0.05, 0.25]]} />
        <FlowArrow x1={425} y1={660} x2={360} y2={660} timings={[[0.3, 0.5]]} />
      </div>
      <svg aria-hidden="true" style={{ position: "absolute", left: 352, top: 542, opacity: authOpacity, pointerEvents: "none" }} width={826} height={56}>
        <path d="M 8 38 H 38 V 8 H 778 V 38 H 818" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - authProgress} fill="none" stroke="#63817c" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 808 32 L 818 38 L 808 44" fill="none" stroke="#63817c" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(authProgress, [0.9, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </svg>
      <div style={{ position: "absolute", left: 650, top: 538, padding: "3px 8px", borderRadius: 5, background: "#d8eee8", color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.4, opacity: authOpacity * Math.min(1, authProgress * 3) }}>USER AUTHENTICATES · WHEN REQUIRED</div>

      <FlowArrow x1={360} y1={626} x2={425} y2={626} timings={[[2.5, 2.8]]} />
      <FlowArrow x1={425} y1={710} x2={360} y2={710} timings={[[7.95, 8.25]]} />
      <FlowArrow x1={1080} y1={645} x2={1170} y2={645} timings={[[1.35, 1.75], [4.2, 4.5]]} />
      <FlowArrow x1={1170} y1={700} x2={1080} y2={700} timings={[[1.85, 2.2], [5.2, 5.55]]} />
      <FlowArrow x1={740} y1={565} x2={740} y2={535} timings={[[2.75, 3.1], [5.95, 6.3]]} />
      <FlowArrow x1={845} y1={535} x2={845} y2={565} timings={[[4.05, 4.4], [7.15, 7.5]]} />

      <div style={{ position: "absolute", left: 100, top: 785, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 10, opacity: appear(7.3) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 700 }}>
          <span style={{ color: "#425a69", letterSpacing: 0.8 }}>CONNECTION OPTIONS</span>
          <span style={{ padding: "6px 9px", borderRadius: 7, background: "#edf4f1", color: "#006b62" }}>HTTP · remote</span>
          <span style={{ padding: "6px 9px", borderRadius: 7, background: "#edf4f1", color: "#006b62" }}>Local process</span>
          <span style={{ marginLeft: 12, color: "#425a69" }}>AUTH · User ↔ Harness · Harness ↔ MCP (when required)</span>
        </div>
        <div style={{ marginTop: 8, color: "#172a3a", fontSize: 18, fontWeight: 700 }}>The Harness discovers tools first and sends the available tools with each Model request. MCP servers may expose more than tools.</div>
      </div>
    </>
  );
};

export const MCPSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 08
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>MCP</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>The Harness discovers MCP tools, then shares them with the Model.</div>
    <MCPFlow />
  </AbsoluteFill>
);
