import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const AgentLoopFlow: React.FC = () => {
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
      <div style={{ position: "absolute", left: 80, top: 380, width: 270, height: 190, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>TASK</div>
        <div style={{ position: "absolute", left: 16, top: 55, width: 234, height: 112, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "#edf4f1", opacity: appear(0.25) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>USER REQUEST</div>
          <div style={{ marginTop: 7, fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>“Write a km-to-miles converter. Check 10 km.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 400, top: 315, width: 610, height: 430, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 1.4 }}>AGENT · CHOOSE, THEN ADJUST</div>
        <div style={{ position: "absolute", left: 20, top: 55, width: 570, height: 92, padding: "9px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(0.8) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 1 · FIRST TRY</div>
          <div style={{ marginTop: 5, fontSize: 19, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 1.6</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 167, width: 570, height: 92, padding: "9px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(2.85) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 2 · REVISE FROM THE FEEDBACK</div>
          <div style={{ marginTop: 5, fontSize: 19, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 0.60</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 279, width: 570, height: 92, padding: "9px 12px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(5.15) }}>
          <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>TRIAL 3 · ADJUST AGAIN</div>
          <div style={{ marginTop: 5, fontSize: 19, fontWeight: 700, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}>miles = km × 0.62</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1100, top: 315, width: 400, height: 430, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1.1 }}>HARNESS · TEST RUNNER</div>
        <div style={{ position: "absolute", left: 18, top: 55, width: 360, height: 92, padding: "9px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(1.55) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 1 · EXPECT ≈6.2 mi</div>
          <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700 }}>10 km → 16.0 mi · FAIL</div>
          <div style={{ marginTop: 3, color: "#425a69", fontSize: 12, fontWeight: 700 }}>Feedback goes back to the agent.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 167, width: 360, height: 92, padding: "9px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(3.65) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 2 · SAME TEST</div>
          <div style={{ marginTop: 5, fontSize: 16, fontWeight: 700 }}>10 km → 6.0 mi · FAIL</div>
          <div style={{ marginTop: 3, color: "#425a69", fontSize: 12, fontWeight: 700 }}>Revise and run it again.</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 279, width: 360, height: 92, padding: "9px 11px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(6.05) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>CHECK 3 · SAME TEST</div>
          <div style={{ marginTop: 5, color: "#006b62", fontSize: 16, fontWeight: 700 }}>10 km → 6.2 mi · PASS</div>
          <div style={{ marginTop: 3, color: "#425a69", fontSize: 12, fontWeight: 700 }}>The result returns to the agent.</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 350, top: 450, width: 50, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 378, top: 432, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>

      <div style={{ position: "absolute", left: 1010, top: 420, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1072, top: 402, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1010, top: 467, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1000, top: 449, color: "#425a69", fontSize: 24, fontWeight: 700 }}>←</div>

      <div style={{ position: "absolute", left: 1010, top: 532, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1072, top: 514, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1010, top: 579, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1000, top: 561, color: "#425a69", fontSize: 24, fontWeight: 700 }}>←</div>

      <div style={{ position: "absolute", left: 1010, top: 644, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1072, top: 626, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1010, top: 691, width: 90, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1000, top: 673, color: "#425a69", fontSize: 24, fontWeight: 700 }}>←</div>

      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(0.45, 1, 350, 388, 445, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(1.2, 1.7, 1010, 1088, 415, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(2.15, 2.65, 1100, 1010, 462, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(3.25, 3.75, 1010, 1088, 527, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(4.25, 4.75, 1100, 1010, 574, "#b04a00") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(5.55, 6.05, 1010, 1088, 639, "#006b62") }} />
      <div style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", ...signal(6.75, 7.25, 1100, 1010, 686, "#006b62") }} />

      <div style={{ position: "absolute", left: 100, top: 790, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 14, fontSize: 20, fontWeight: 700, opacity: appear(7.5) }}>
        PASS → 10 km ≈ 6.2 mi. The loop can also stop for another reason or a limit.
      </div>
    </>
  );
};

export const AgentLoopSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 11
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Agent Loop</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>Try, check the result, adjust, and repeat.</div>
    <AgentLoopFlow />
  </AbsoluteFill>
);
