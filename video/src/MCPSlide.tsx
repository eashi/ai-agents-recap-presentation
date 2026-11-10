import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const MCPFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number, top: number, color: string) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    top,
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    background: color,
  });
  const verticalSignal = (start: number, end: number, from: number, to: number, left: number, color: string) => ({
    left,
    top: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    background: color,
  });

  return (
    <>
      <div style={{ position: "absolute", left: 565, top: 280, width: 450, height: 235, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 18, top: 53, width: 410, height: 30, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, background: "#edf4f1", display: "flex", alignItems: "center", gap: 8, opacity: appear(0.75) }}>
          <div style={{ width: 112, flexShrink: 0, color: "#006b62", fontSize: 10, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 1 · FULL</div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>User: “Find a free room at 2pm.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 88, width: 410, height: 30, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #c6d4d0", display: "flex", alignItems: "center", gap: 10, opacity: appear(2.15) }}>
          <div style={{ width: 78, flexShrink: 0, color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 1</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 13, fontWeight: 700 }}>find_room({`{`} time: "2pm" {`}`})</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 123, width: 410, height: 70, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, background: "#edf4f1", opacity: appear(4.95) }}>
          <div style={{ color: "#006b62", fontSize: 10, fontWeight: 700, letterSpacing: 0.3 }}>INPUT 2 · FULL CONVERSATION SO FAR</div>
          <div style={{ marginTop: 2, whiteSpace: "pre-line", fontSize: 12, lineHeight: 1.15, fontWeight: 700 }}>{`User: “Find a free room at 2pm.”
Assistant tool call: find_room({time: "2pm"})
Tool result: Cedar room · available`}</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 198, width: 410, height: 30, padding: "5px 8px", boxSizing: "border-box", borderRadius: 8, border: "1px solid #c6d4d0", display: "flex", alignItems: "center", gap: 10, opacity: appear(6.05) }}>
          <div style={{ width: 78, flexShrink: 0, color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 2</div>
          <div style={{ color: "#006b62", fontSize: 13, fontWeight: 700 }}>Cedar room is free.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 565, width: 260, height: 185, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 16, top: 48, width: 224, height: 56, padding: "9px 10px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(0.2) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>REQUEST</div>
          <div style={{ marginTop: 4, fontSize: 17, lineHeight: 1.15, fontWeight: 700 }}>“Find a free room at 2pm.”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 115, width: 224, height: 52, padding: "8px 10px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(6.95) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>REPLY</div>
          <div style={{ marginTop: 3, color: "#006b62", fontSize: 17, fontWeight: 700 }}>“Cedar room is free.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 425, top: 565, width: 655, height: 185, padding: 18, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>HARNESS / APP</div>
        <div style={{ position: "absolute", right: 18, top: 16, padding: "5px 8px", borderRadius: 6, background: "#1c2b33", color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.8 }}>MCP CLIENT</div>
        <div style={{ position: "absolute", left: 18, top: 49, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(0.65) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>1 · SEND REQUEST</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>User question → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 80, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(2.25) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>2 · DISCOVER &amp; RUN</div>
          <div style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 14, fontWeight: 700 }}>find_room(...) → MCP server</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 111, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(4.75) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>3 · RESEND FULL HISTORY</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Request + tool call + result → Model</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 142, width: 619, height: 27, display: "flex", alignItems: "center", padding: "0 9px", borderRadius: 7, background: "#1c2b33", opacity: appear(6.55) }}>
          <div style={{ width: 185, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>4 · RELAY FINAL ANSWER</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Model reply → User</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1170, top: 420, width: 330, height: 330, padding: 20, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 13, fontWeight: 700, letterSpacing: 1.2 }}>THIRD-PARTY</div>
        <div style={{ marginTop: 4, color: "#172a3a", fontSize: 26, fontWeight: 700 }}>MCP server</div>
        <div style={{ marginTop: 3, color: "#425a69", fontSize: 15, fontWeight: 700 }}>WORKSPACE</div>
        <div style={{ position: "absolute", left: 18, top: 93, color: "#425a69", fontSize: 12, fontWeight: 700, letterSpacing: 0.8 }}>EXPOSED TOOLS</div>
        <div style={{ position: "absolute", left: 18, top: 119, padding: "8px 10px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.4) }}>find_room</div>
        <div style={{ position: "absolute", left: 18, top: 163, padding: "8px 10px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 15, fontWeight: 700, opacity: appear(0.4) }}>check_availability</div>
        <div style={{ position: "absolute", left: 18, top: 212, width: 290, height: 45, padding: "11px 10px", boxSizing: "border-box", borderRadius: 8, background: "#f6f7f2", color: "#425a69", fontSize: 14, fontWeight: 700, opacity: appear(3.55) }}>Runs the requested tool</div>
        <div style={{ position: "absolute", left: 18, top: 266, width: 290, color: "#006b62", fontSize: 14, fontWeight: 700, opacity: appear(4.45) }}>RESULT · Cedar room available</div>
      </div>

      <div style={{ position: "absolute", left: 360, top: 625, width: 65, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 360, top: 710, width: 65, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1080, top: 645, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1080, top: 700, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 740, top: 515, width: 3, height: 50, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 845, top: 515, width: 3, height: 50, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 360, top: 611, color: "#425a69", fontSize: 22, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 360, top: 696, color: "#425a69", fontSize: 22, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 1107, top: 631, color: "#425a69", fontSize: 22, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1080, top: 686, color: "#425a69", fontSize: 22, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 728, top: 522, color: "#425a69", fontSize: 18, fontWeight: 700 }}>↑</div>
      <div style={{ position: "absolute", left: 833, top: 522, color: "#425a69", fontSize: 18, fontWeight: 700 }}>↓</div>
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(0.35, 0.75, 360, 415, 620, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...verticalSignal(0.7, 1.05, 558, 515, 734, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...verticalSignal(2.3, 2.65, 515, 558, 839, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(3, 3.45, 1080, 1160, 639, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(4.15, 4.6, 1160, 1080, 694, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...verticalSignal(4.75, 5.1, 558, 515, 734, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...verticalSignal(6.15, 6.5, 515, 558, 839, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(7.05, 7.5, 425, 360, 704, "#b04a00") }} />

      <div style={{ position: "absolute", left: 100, top: 785, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 10, opacity: appear(7.3) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 700 }}>
          <span style={{ color: "#425a69", letterSpacing: 0.8 }}>CONNECTION OPTIONS</span>
          <span style={{ padding: "6px 9px", borderRadius: 7, background: "#edf4f1", color: "#006b62" }}>HTTP · remote</span>
          <span style={{ padding: "6px 9px", borderRadius: 7, background: "#edf4f1", color: "#006b62" }}>Local process</span>
          <span style={{ marginLeft: 12, color: "#425a69" }}>Authentication · when required</span>
        </div>
        <div style={{ marginTop: 8, color: "#172a3a", fontSize: 18, fontWeight: 700 }}>Each model input includes the conversation so far—not just the latest result. MCP servers may expose more than tools.</div>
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
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>The model requests a tool; the harness calls it through an MCP server.</div>
    <MCPFlow />
  </AbsoluteFill>
);
