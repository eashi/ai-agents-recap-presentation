import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const AgentFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number, top: number, color: string) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    top,
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    background: color,
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 350, width: 220, height: 370, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>USER</div>
        <div style={{ position: "absolute", left: 16, top: 55, width: 184, height: 135, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "#edf4f1", opacity: appear(0.25) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>REQUEST</div>
          <div style={{ marginTop: 7, fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>“Plan an Oslo weekend. I like walking.”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 207, width: 184, height: 137, padding: "12px 13px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 10, opacity: appear(7.05) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>EXAMPLE PLAN</div>
          <div style={{ marginTop: 7, color: "#006b62", fontSize: 17, lineHeight: 1.25, fontWeight: 700 }}>Walk on the clearer day; keep indoor plans for rain.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 380, top: 305, width: 560, height: 435, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 1.5 }}>AGENT 1 · TRIP PLANNER</div>
        <div style={{ position: "absolute", left: 20, top: 58, width: 520, height: 56, padding: "9px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(0.85) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>ROLE</div>
          <div style={{ marginTop: 4, fontSize: 16, fontWeight: 700 }}>Plan a short city break</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 122, width: 520, height: 66, padding: "9px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(1.2) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>INSTRUCTIONS</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Make a concise itinerary; adapt it to the weather.</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 196, width: 520, height: 58, padding: "9px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(1.55) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>CONTEXT</div>
          <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700 }}>Oslo · Jun 12–14 · prefers walking</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 262, width: 520, height: 50, padding: "8px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", display: "flex", alignItems: "center", gap: 8, opacity: appear(1.9) }}>
          <div style={{ marginRight: 4, color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>TOOLS</div>
          <div style={{ padding: "6px 9px", borderRadius: 6, background: "#263b42", fontSize: 13, fontWeight: 700 }}>Map</div>
          <div style={{ padding: "6px 9px", borderRadius: 6, background: "#263b42", fontSize: 13, fontWeight: 700 }}>Itinerary builder</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 320, width: 520, height: 94, padding: "10px 12px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(2.1) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>DELEGATE TO WEATHER SCOUT</div>
          <div style={{ marginTop: 5, fontSize: 14, lineHeight: 1.25, fontWeight: 700 }}>“Check Oslo, Jun 12–14. Send back rainy and clear periods.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1010, top: 330, width: 490, height: 400, padding: 19, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1.2 }}>AGENT 2 · WEATHER SCOUT</div>
        <div style={{ position: "absolute", left: 18, top: 58, width: 450, height: 52, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(2.65) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>ROLE</div>
          <div style={{ marginTop: 3, fontSize: 15, fontWeight: 700 }}>Summarize the local forecast</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 118, width: 450, height: 58, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(2.95) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>INSTRUCTIONS</div>
          <div style={{ marginTop: 3, fontSize: 14, fontWeight: 700 }}>Report likely rain and clear periods.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 184, width: 450, height: 58, padding: "8px 11px", boxSizing: "border-box", border: "1px solid #c6d4d0", borderRadius: 9, opacity: appear(3.35) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>CONTEXT SENT FOR THIS TASK</div>
          <div style={{ marginTop: 3, fontSize: 14, fontWeight: 700 }}>Oslo · Jun 12–14</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 250, width: 450, height: 48, padding: "7px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", display: "flex", alignItems: "center", gap: 10, opacity: appear(3.75) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>TOOL</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>Forecast service</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 306, width: 450, height: 70, padding: "9px 11px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(5.15) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>EXAMPLE RESULT</div>
          <div style={{ marginTop: 4, color: "#006b62", fontSize: 16, fontWeight: 700 }}>Rain Fri · clearer Sat</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 320, top: 470, width: 60, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 940, top: 655, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 940, top: 700, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 340, top: 454, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 961, top: 638, color: "#425a69", fontSize: 23, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 961, top: 683, color: "#425a69", fontSize: 23, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(0.65, 1.2, 320, 368, 465, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(2.35, 2.95, 940, 1000, 649, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(5.8, 6.4, 1000, 940, 694, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(6.75, 7.35, 380, 320, 649, "#b04a00") }} />

      <div style={{ position: "absolute", left: 100, top: 790, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 14, fontSize: 20, fontWeight: 700, opacity: appear(7.6) }}>
        Agents may use separate contexts; packaging and orchestration vary by system.
      </div>
    </>
  );
};

export const AgentsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 10
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Agents</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>An agent brings role, instructions, tools, and context to a task.</div>
    <AgentFlow />
  </AbsoluteFill>
);
