import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const InstructionsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signal = (start: number, end: number, from: number, to: number) => ({
    left: interpolate(frame, [start * fps, end * fps], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    opacity: interpolate(frame, [start * fps, (start + 0.15) * fps, (end - 0.15) * fps, end * fps], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 330, width: 375, height: 220, padding: 23, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>MARKDOWN FILE</div>
          <div style={{ color: "#006b62", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>REUSE EACH TIME</div>
        </div>
        <div style={{ marginTop: 16, padding: "13px 15px", borderRadius: 11, background: "#edf4f1" }}>
          <div style={{ color: "#006b62", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17, fontWeight: 700 }}>writing-helper.md</div>
          <div style={{ marginTop: 9, color: "#172a3a", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17, lineHeight: 1.45 }}>
            # Writing helper<br />- Use plain language<br />- Keep it under 3 sentences
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 575, width: 375, height: 170, padding: "21px 23px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>VARIABLE USER REQUEST</div>
        <div style={{ marginTop: 12, color: "#006b62", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>THIS TIME</div>
        <div style={{ marginTop: 4, fontSize: 23, lineHeight: 1.2, fontWeight: 700 }}>“Explain photosynthesis simply.”</div>
        <div style={{ marginTop: 9, color: "#425a69", fontSize: 16 }}>Next time: “Explain gravity simply.”</div>
      </div>

      <div style={{ position: "absolute", left: 565, top: 330, width: 515, height: 390, padding: 25, boxSizing: "border-box", borderRadius: 22, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
        <div style={{ color: "#9de2d1", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ marginTop: 23, color: "#d2dedb", fontSize: 16, fontWeight: 700, letterSpacing: 1.5 }}>PUTS BOTH INTO THE REQUEST</div>
        <div style={{ position: "absolute", left: 25, top: 115, width: 465, height: 75, padding: "17px 19px", boxSizing: "border-box", border: "2px solid #648c85", borderRadius: 12, background: "#1c2b33", opacity: appear(1.9) }}>
          <span style={{ color: "#9de2d1", fontSize: 17, fontWeight: 700 }}>REUSABLE INSTRUCTIONS</span>
          <span style={{ float: "right", color: "#ffffff", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17 }}>writing-helper.md</span>
        </div>
        <div style={{ position: "absolute", left: 25, top: 212, width: 465, height: 75, padding: "17px 19px", boxSizing: "border-box", borderRadius: 12, background: "#ffffff", color: "#172a3a", opacity: appear(3.2) }}>
          <span style={{ color: "#425a69", fontSize: 17, fontWeight: 700 }}>CURRENT REQUEST</span>
          <span style={{ float: "right", color: "#172a3a", fontSize: 17, fontWeight: 700 }}>Photosynthesis…</span>
        </div>
        <div style={{ position: "absolute", left: 25, top: 320, width: 465, borderTop: "1px solid #52656b", paddingTop: 15, color: "#9de2d1", fontSize: 17, fontWeight: 700, letterSpacing: 1.5, textAlign: "center", opacity: appear(4.4) }}>
          INSTRUCTIONS + REQUEST → MODEL
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 385, width: 310, height: 270, padding: 25, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 28, color: "#425a69", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(6) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 10, color: "#006b62", fontSize: 24, lineHeight: 1.3, fontWeight: 700, opacity: appear(6) }}>“Plants use sunlight to make food.”</div>
      </div>

      <svg aria-hidden="true" style={{ position: "absolute", top: 429, left: 475 }} width="80" height="20" viewBox="0 0 80 20">
        <path d="M 2 10 H 78 M 68 4 L 78 10 L 68 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" style={{ position: "absolute", top: 649, left: 475 }} width="80" height="20" viewBox="0 0 80 20">
        <path d="M 2 10 H 78 M 68 4 L 78 10 L 68 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg aria-hidden="true" style={{ position: "absolute", top: 509, left: 1080 }} width="100" height="20" viewBox="0 0 100 20">
        <path d="M 2 10 H 98 M 88 4 L 98 10 L 88 16" fill="none" stroke="#63817c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", top: 432, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(1.1, 1.9, 475, 545) }} />
      <div style={{ position: "absolute", top: 652, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(2.4, 3.2, 475, 545) }} />
      <div style={{ position: "absolute", top: 512, width: 14, height: 14, borderRadius: "50%", background: "#006b62", ...signal(4.9, 5.8, 1080, 1170) }} />

      <div style={{ position: "absolute", left: 100, top: 775, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 20, fontSize: 27, fontWeight: 700, opacity: appear(6.7) }}>
        Reuse the file; change the request. How it’s loaded varies by harness.
      </div>
    </>
  );
};

export const InstructionsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 05
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Instructions</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>A reusable Markdown file can replace repeated prompt text.</div>
    <InstructionsFlow />
  </AbsoluteFill>
);
