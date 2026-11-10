import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const SessionFlow: React.FC = () => {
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
      <div style={{ position: "absolute", left: 100, top: 325, width: 300, height: 425, padding: 20, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 18, top: 61, width: 260, height: 112, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "#edf4f1", opacity: appear(0.25) }}>
          <div style={{ color: "#006b62", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 1 · EARLIER</div>
          <div style={{ marginTop: 7, fontSize: 19, lineHeight: 1.2, fontWeight: 700 }}>“I’m visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 197, width: 260, height: 99, padding: "12px 13px", boxSizing: "border-box", border: "1px solid #c6d4d0", borderRadius: 10, opacity: appear(3.15) }}>
          <div style={{ color: "#425a69", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 2 · LATER</div>
          <div style={{ marginTop: 7, fontSize: 19, lineHeight: 1.2, fontWeight: 700 }}>“What should I pack?”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 318, width: 260, height: 78, padding: "11px 13px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 10, opacity: appear(7.05) }}>
          <div style={{ color: "#425a69", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>REPLY</div>
          <div style={{ marginTop: 5, color: "#006b62", fontSize: 17, lineHeight: 1.2, fontWeight: 700 }}>“Pack layers and a rain jacket.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 470, top: 325, width: 640, height: 425, padding: 20, boxSizing: "border-box", borderRadius: 20, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>SESSION · trip-42</div>
        <div style={{ position: "absolute", right: 20, top: 17, color: "#d2dedb", fontSize: 13, fontWeight: 700 }}>EXAMPLE ID</div>
        <div style={{ position: "absolute", left: 20, top: 62, width: 600, height: 113, padding: "12px 14px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 10, background: "#1c2b33", opacity: appear(0.9) }}>
          <div style={{ color: "#9de2d1", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 1 · HISTORY</div>
          <div style={{ marginTop: 7, fontSize: 16, fontWeight: 700 }}>User: “I’m visiting Oslo next week.”</div>
          <div style={{ marginTop: 5, color: "#d2dedb", fontSize: 15, opacity: appear(2.3) }}>Assistant: “I can help you plan your trip.”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 190, width: 600, height: 67, padding: "10px 14px", boxSizing: "border-box", borderRadius: 10, background: "#263b42", opacity: appear(2.6) }}>
          <div style={{ color: "#9de2d1", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>DETAIL AVAILABLE IN THIS SESSION</div>
          <div style={{ marginTop: 5, fontSize: 17, fontWeight: 700 }}>Destination: Oslo · Timing: next week</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 272, width: 600, height: 112, padding: "12px 14px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 10, background: "#1c2b33", opacity: appear(4.25) }}>
          <div style={{ color: "#9de2d1", fontSize: 12, fontWeight: 700, letterSpacing: 0.7 }}>TURN 2 · CONTEXT SELECTED FOR THIS REQUEST</div>
          <div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.3, fontWeight: 700 }}>Current: “What should I pack?”</div>
          <div style={{ marginTop: 4, color: "#d2dedb", fontSize: 14 }}>Relevant history: “I’m visiting Oslo next week.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1180, top: 325, width: 320, height: 425, padding: 20, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 18, top: 61, width: 280, height: 60, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(1.3) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>INPUT 1 · FIRST TURN</div>
          <div style={{ marginTop: 4, fontSize: 14, lineHeight: 1.2, fontWeight: 700 }}>“I’m visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 127, width: 280, height: 60, padding: "8px 11px", boxSizing: "border-box", border: "1px solid #c6d4d0", borderRadius: 9, opacity: appear(2.05) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 1</div>
          <div style={{ marginTop: 4, color: "#006b62", fontSize: 14, lineHeight: 1.2, fontWeight: 700 }}>“I can help plan your trip.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 193, width: 280, height: 111, padding: "8px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(4.8) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>INPUT 2 · CURRENT + RELEVANT CONTEXT</div>
          <div style={{ marginTop: 5, fontSize: 14, lineHeight: 1.2, fontWeight: 700 }}>“What should I pack?”</div>
          <div style={{ marginTop: 4, color: "#425a69", fontSize: 13, lineHeight: 1.2 }}>“I’m visiting Oslo next week.”</div>
        </div>
        <div style={{ position: "absolute", left: 18, top: 310, width: 280, height: 91, padding: "8px 11px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(6.1) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>OUTPUT 2 · EXAMPLE</div>
          <div style={{ marginTop: 5, color: "#006b62", fontSize: 16, lineHeight: 1.2, fontWeight: 700 }}>“Pack layers and a rain jacket.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 400, top: 423, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1110, top: 416, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1110, top: 481, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1110, top: 572, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1110, top: 668, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 400, top: 587, width: 70, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 458, top: 408, color: "#425a69", fontSize: 25, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1137, top: 401, color: "#425a69", fontSize: 25, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1110, top: 466, color: "#425a69", fontSize: 25, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 1137, top: 557, color: "#425a69", fontSize: 25, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1110, top: 653, color: "#425a69", fontSize: 25, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 458, top: 572, color: "#425a69", fontSize: 25, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(0.65, 1.2, 400, 460, 418, "#006b62") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(1.25, 1.8, 1110, 1170, 411, "#006b62") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(2.05, 2.6, 1170, 1110, 476, "#b04a00") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(4.65, 5.2, 1110, 1170, 567, "#006b62") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(6.45, 7, 1170, 1110, 663, "#b04a00") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(3.45, 4, 400, 460, 582, "#006b62") }} />

      <div style={{ position: "absolute", left: 100, top: 790, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 15, fontSize: 21, fontWeight: 700, opacity: appear(7.4) }}>
        Session history or state may persist; the harness chooses what context to send. Retention varies.
      </div>
    </>
  );
};

export const SessionSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 09
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Session</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>A session groups related turns and can carry context forward.</div>
    <SessionFlow />
  </AbsoluteFill>
);
