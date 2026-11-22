import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const HarnessFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = (start: number) => interpolate(frame, [start * fps, (start + 0.4) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 315, width: 330, height: 360, padding: "28px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ marginTop: 15, color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>OLD MESSAGE</div>
        <div style={{ marginTop: 4, fontSize: 25, lineHeight: 1.25, fontWeight: 700 }}>“I live in Oslo.”</div>
        <div style={{ marginTop: 8, opacity: fadeIn(4) }}>
          <span style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>FIRST REPLY </span>
          <span style={{ color: "var(--accent)", fontSize: 22, fontWeight: 700 }}>“Got it.”</span>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(4.5) }}>
          <div style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>NEW MESSAGE</div>
          <div style={{ marginTop: 2, fontSize: 21, lineHeight: 1.2, fontWeight: 700 }}>“Where do I live?”</div>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(8) }}>
          <span style={{ color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>SECOND REPLY </span>
          <span style={{ color: "var(--accent)", fontSize: 22, fontWeight: 700 }}>“Oslo.”</span>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 590, top: 310, width: 420, height: 365, padding: "26px 28px", boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>IN BETWEEN</div>
        <div style={{ marginTop: 10, fontSize: 43, fontWeight: 700 }}>Harness</div>
        <div style={{ marginTop: 14, opacity: fadeIn(0.9) }}>
          <div style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>FIRST SEND</div>
          <div style={{ marginTop: 2, color: "var(--text)", fontSize: 21 }}>“I live in Oslo.”</div>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(3) }}>
          <div style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>FIRST REPLY</div>
          <div style={{ marginTop: 2, color: "var(--text)", fontSize: 21 }}>“Got it.”</div>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(5) }}>
          <div style={{ color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>FOLLOW-UP · FULL HISTORY</div>
          <div style={{ marginTop: 2, color: "var(--text)", fontSize: 18, lineHeight: 1.2 }}>“I live in Oslo.”<br />“Got it.”<br />“Where do I live?”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1170, top: 315, width: 330, height: 360, padding: "24px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 14, opacity: fadeIn(2) }}>
          <div style={{ color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>INPUT 1</div>
          <div style={{ marginTop: 2, fontSize: 20 }}>“I live in Oslo.”</div>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(2.5) }}>
          <div style={{ color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>REPLY 1</div>
          <div style={{ marginTop: 2, color: "var(--accent)", fontSize: 21, fontWeight: 700 }}>“Got it.”</div>
        </div>
        <div style={{ marginTop: 8, opacity: fadeIn(6) }}>
          <div style={{ color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>INPUT 2 · FULL HISTORY</div>
          <div style={{ marginTop: 2, fontSize: 17, lineHeight: 1.15 }}>“I live in Oslo.”<br />“Got it.”<br />“Where do I live?”</div>
        </div>
        <div style={{ marginTop: 7, opacity: fadeIn(6.5) }}>
          <span style={{ color: "var(--muted)", fontSize: 15, fontWeight: 700, letterSpacing: 1 }}>REPLY 2 </span>
          <span style={{ color: "var(--accent)", fontSize: 22, fontWeight: 700 }}>“Oslo.”</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 430, top: 340, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(0.3) }}>OLD MESSAGE</div>
      <div style={{ position: "absolute", left: 1010, top: 340, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(1.3) }}>OLD MESSAGE</div>
      <div style={{ position: "absolute", left: 430, top: 397, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(3.5) }}>FIRST REPLY</div>
      <div style={{ position: "absolute", left: 1010, top: 397, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(2.5) }}>FIRST REPLY</div>
      <div style={{ position: "absolute", left: 430, top: 454, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(4.5) }}>NEW MESSAGE</div>
      <div style={{ position: "absolute", left: 1010, top: 511, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(5.5) }}>FULL HISTORY</div>
      <div style={{ position: "absolute", left: 1010, top: 568, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(6.5) }}>FINAL ANSWER</div>
      <div style={{ position: "absolute", left: 430, top: 568, width: 160, textAlign: "center", color: "var(--muted)", fontSize: 16, fontWeight: 700, opacity: fadeIn(7.5) }}>FINAL ANSWER</div>
      <FlowArrow x1={440} y1={372} x2={580} y2={372} timings={[[0.4, 1]]} />
      <FlowArrow x1={1020} y1={372} x2={1160} y2={372} timings={[[1.4, 2]]} />
      <FlowArrow x1={1160} y1={429} x2={1020} y2={429} timings={[[2.5, 3]]} />
      <FlowArrow x1={580} y1={429} x2={440} y2={429} timings={[[3.5, 4]]} />
      <FlowArrow x1={440} y1={486} x2={580} y2={486} timings={[[4.5, 5]]} />
      <FlowArrow x1={1020} y1={543} x2={1160} y2={543} timings={[[5.5, 6]]} />
      <FlowArrow x1={1160} y1={600} x2={1020} y2={600} timings={[[6.5, 7]]} />
      <FlowArrow x1={580} y1={600} x2={440} y2={600} timings={[[7.5, 8]]} />
    </>
  );
};

export const HarnessSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 03
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Harness</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>The software between you and the model.</div>
    <HarnessFlow />
  </AbsoluteFill>
);
