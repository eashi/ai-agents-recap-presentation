import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const ToolsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number, top: number) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    top,
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 330, width: 300, height: 420, padding: 22, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 20, top: 66, width: 256, height: 124, padding: "13px 14px", boxSizing: "border-box", borderRadius: 11, background: "#edf4f1", opacity: appear(0.25) }}>
          <div style={{ color: "#006b62", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>REQUEST</div>
          <div style={{ marginTop: 8, fontSize: 22, lineHeight: 1.25, fontWeight: 700 }}>“Will it rain in Oslo?”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 211, width: 256, height: 166, padding: "14px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 11, opacity: appear(7.25) }}>
          <div style={{ color: "#425a69", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>FINAL ANSWER</div>
          <div style={{ marginTop: 9, color: "#006b62", fontSize: 21, lineHeight: 1.3, fontWeight: 700 }}>“Rain expected in Oslo. Bring a raincoat.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 485, top: 330, width: 565, height: 420, padding: 23, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 23, top: 64, width: 519, height: 72, padding: "11px 15px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 11, background: "#1c2b33", opacity: appear(1.05) }}>
          <div style={{ color: "#9de2d1", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>1 · FORWARD USER REQUEST TO MODEL</div>
          <div style={{ marginTop: 5, fontSize: 18, fontWeight: 700 }}>“Will it rain in Oslo?”</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 147, width: 519, height: 108, padding: "11px 15px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 11, background: "#1c2b33", opacity: appear(2.75) }}>
          <div style={{ color: "#9de2d1", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>2 · CHECK ACCESS, THEN RUN THE TOOL</div>
          <div style={{ marginTop: 6, color: "#ffffff", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17, fontWeight: 700 }}>get_weather({`{`} city: "Oslo" {`}`})</div>
          <div style={{ marginTop: 5, color: "#d2dedb", fontSize: 15 }}>Weather service · allowed</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 266, width: 519, height: 70, padding: "11px 15px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 11, background: "#1c2b33", opacity: appear(4.55) }}>
          <div style={{ color: "#9de2d1", fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>3 · SEND FULL CONVERSATION TO MODEL</div>
          <div style={{ marginTop: 4, fontSize: 17, fontWeight: 700 }}>Original request + tool call + 8°C · Rain</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 356, width: 519, borderTop: "1px solid #52656b", paddingTop: 10, color: "#9de2d1", fontSize: 14, fontWeight: 700, letterSpacing: 1, opacity: appear(6.8) }}>
          4 · ROUTE THE MODEL’S FINAL ANSWER TO THE USER
        </div>
      </div>

      <div style={{ position: "absolute", left: 1170, top: 330, width: 330, height: 420, padding: 20, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 20, top: 58, width: 286, height: 62, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(1.6) }}>
          <div style={{ color: "#006b62", fontSize: 12, fontWeight: 700, letterSpacing: 0.6 }}>INPUT 1 · USER REQUEST</div>
          <div style={{ marginTop: 4, fontSize: 16, fontWeight: 700 }}>Will it rain in Oslo?</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 128, width: 286, height: 76, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(2.3) }}>
          <div style={{ color: "#006b62", fontSize: 12, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT 1 · TOOL CALL</div>
          <div style={{ marginTop: 5, color: "#172a3a", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 16, lineHeight: 1.2, fontWeight: 700, whiteSpace: "pre-line" }}>{`get_weather({\n  city: "Oslo" })`}</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 212, width: 286, height: 96, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(4.95) }}>
          <div style={{ color: "#006b62", fontSize: 12, fontWeight: 700, letterSpacing: 0.6 }}>INPUT 2 · FULL CONVERSATION</div>
          <div style={{ marginTop: 4, fontSize: 14, lineHeight: 1.22, fontWeight: 700, whiteSpace: "pre-line" }}>{`User: “Will it rain in Oslo?”\nAssistant call: get_weather(Oslo)\nTool result: 8°C · Rain`}</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 316, width: 286, height: 92, padding: "8px 11px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(6.55) }}>
          <div style={{ color: "#425a69", fontSize: 12, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT 2 · FINAL ANSWER</div>
          <div style={{ marginTop: 4, color: "#006b62", fontSize: 16, lineHeight: 1.2, fontWeight: 700 }}>“Rain expected in Oslo. Bring a raincoat.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 400, top: 423, width: 85, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1050, top: 423, width: 120, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1050, top: 511, width: 120, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1050, top: 594, width: 120, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1050, top: 683, width: 120, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 400, top: 683, width: 85, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 450, top: 408, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1122, top: 408, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1050, top: 496, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 1122, top: 579, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1050, top: 668, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 400, top: 668, width: 24, color: "#425a69", fontSize: 26, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#006b62", ...signal(0.65, 1.25, 400, 475, 418) }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#006b62", ...signal(1.25, 1.85, 1050, 1160, 418) }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#006b62", ...signal(2.35, 3.05, 1160, 1050, 506) }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#b04a00", ...signal(4.7, 5.4, 1050, 1160, 589) }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#b04a00", ...signal(6.45, 7.05, 1160, 1050, 678) }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", background: "#b04a00", ...signal(7.05, 7.65, 475, 400, 678) }} />

      <div style={{ position: "absolute", left: 100, top: 797, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 17, display: "flex", alignItems: "center", gap: 13, opacity: appear(7.7) }}>
        <div style={{ marginRight: 5, color: "#425a69", fontSize: 16, fontWeight: 700 }}>TOOLS CAN WRAP</div>
        <div style={{ padding: "8px 12px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontSize: 16, fontWeight: 700 }}>functions</div>
        <div style={{ padding: "8px 12px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontSize: 16, fontWeight: 700 }}>shell commands</div>
        <div style={{ padding: "8px 12px", borderRadius: 8, background: "#edf4f1", color: "#006b62", fontSize: 16, fontWeight: 700 }}>external services</div>
        <div style={{ marginLeft: "auto", color: "#172a3a", fontSize: 16, fontWeight: 700 }}>Expose only permitted actions.</div>
      </div>
    </>
  );
};

export const ToolsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 07
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Tools</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>The model requests a tool; the harness runs it and returns the result.</div>
    <ToolsFlow />
  </AbsoluteFill>
);
