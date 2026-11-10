import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const HarnessFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 333, width: 330, height: 276, padding: "28px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ marginTop: 15, color: "#006b62", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>OLD MESSAGE</div>
        <div style={{ marginTop: 4, fontSize: 25, lineHeight: 1.25, fontWeight: 700 }}>“I live in Oslo.”</div>
        <div style={{ marginTop: 14, opacity: fadeIn(3) }}>
          <div style={{ color: "#006b62", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>NEW MESSAGE</div>
          <div style={{ marginTop: 4, fontSize: 24, lineHeight: 1.2, fontWeight: 700 }}>“Where do I live?”</div>
        </div>
        <div style={{ marginTop: 12, opacity: fadeIn(7.2) }}>
          <span style={{ color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>ANSWER </span>
          <span style={{ color: "#006b62", fontSize: 25, fontWeight: 700 }}>“Oslo.”</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 590, top: 310, width: 420, height: 322, padding: "26px 28px", boxSizing: "border-box", borderRadius: 22, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>IN BETWEEN</div>
        <div style={{ marginTop: 10, fontSize: 43, fontWeight: 700 }}>Harness</div>
        <div style={{ marginTop: 14, opacity: fadeIn(0.9) }}>
          <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>OLD MESSAGE</div>
          <div style={{ marginTop: 4, color: "#ffffff", fontSize: 23 }}>“I live in Oslo.”</div>
        </div>
        <div style={{ marginTop: 12, opacity: fadeIn(3.8) }}>
          <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>NEW MESSAGE</div>
          <div style={{ marginTop: 4, color: "#ffffff", fontSize: 23 }}>“Where do I live?”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1170, top: 333, width: 330, height: 276, padding: "28px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 14, opacity: fadeIn(2.3) }}>
          <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>OLD MESSAGE</div>
          <div style={{ marginTop: 4, fontSize: 22 }}>“I live in Oslo.”</div>
        </div>
        <div style={{ marginTop: 13, opacity: fadeIn(5.1) }}>
          <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1 }}>NEW MESSAGE</div>
          <div style={{ marginTop: 4, fontSize: 22 }}>“Where do I live?”</div>
        </div>
        <div style={{ marginTop: 13, opacity: fadeIn(5.5) }}>
          <span style={{ color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>ANSWER </span>
          <span style={{ color: "#006b62", fontSize: 25, fontWeight: 700 }}>“Oslo.”</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 430, top: 397, width: 160, textAlign: "center", color: "#425a69", fontSize: 18, fontWeight: 700, opacity: interpolate(frame, [3 * fps, 3.3 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>OLD MESSAGE</div>
      <div style={{ position: "absolute", left: 430, top: 397, width: 160, textAlign: "center", color: "#425a69", fontSize: 18, fontWeight: 700, opacity: fadeIn(3.2) }}>NEW MESSAGE</div>
      <div style={{ position: "absolute", left: 1010, top: 390, width: 160, textAlign: "center", color: "#425a69", fontSize: 17, fontWeight: 700, opacity: interpolate(frame, [3.8 * fps, 4.1 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>OLD MESSAGE</div>
      <div style={{ position: "absolute", left: 1010, top: 390, width: 160, textAlign: "center", color: "#425a69", fontSize: 17, fontWeight: 700, opacity: fadeIn(4) }}>OLD + NEW</div>
      <div style={{ position: "absolute", left: 430, top: 515, width: 160, textAlign: "center", color: "#425a69", fontSize: 20, fontWeight: 700 }}>ANSWER</div>
      <div style={{ position: "absolute", left: 1010, top: 515, width: 160, textAlign: "center", color: "#425a69", fontSize: 20, fontWeight: 700 }}>ANSWER</div>
      {[440, 1020].map((x) => (
        <svg key={x} aria-hidden="true" width="140" height="70" viewBox="0 0 140 70" style={{ position: "absolute", top: 435, left: x }}>
          <path d="M 2 12 H 138 M 128 6 L 138 12 L 128 18 M 138 58 H 2 M 12 52 L 2 58 L 12 64" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ))}
      <div style={{ position: "absolute", top: 439, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(0.4, 1.3, 445, 565) }} />
      <div style={{ position: "absolute", top: 439, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(1.4, 2.4, 1025, 1145) }} />
      <div style={{ position: "absolute", top: 439, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(3.1, 4, 445, 565) }} />
      <div style={{ position: "absolute", top: 439, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(4.1, 5.2, 1025, 1145) }} />
      <div style={{ position: "absolute", top: 485, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(5.8, 6.4, 1145, 1025) }} />
      <div style={{ position: "absolute", top: 485, width: 16, height: 16, borderRadius: "50%", background: "#006b62", ...signal(6.6, 7.2, 565, 445) }} />
    </>
  );
};

export const HarnessSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 03
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Harness</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>The software between you and the model.</div>
    <HarnessFlow />
    <div style={{ position: "absolute", left: 100, top: 703, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 26, fontSize: 32, fontWeight: 700 }}>First the old message. Then the old message with the new one.</div>
    <div style={{ position: "absolute", left: 100, top: 797, color: "#425a69", fontSize: 22 }}>The harness resends the earlier chat when you send a follow-up.</div>
  </AbsoluteFill>
);
