import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const InstructionsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 230, width: 410, height: 300, padding: 25, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="box-title" style={{ color: "var(--muted)", fontSize: 19, fontWeight: 700, letterSpacing: 1.5 }}>MARKDOWN FILE</div>
          <div style={{ color: "var(--accent)", fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>REUSE EACH TIME</div>
        </div>
        <div style={{ marginTop: 18, padding: "15px 17px", borderRadius: 11, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 23, fontWeight: 700 }}>writing-helper.md</div>
          <div style={{ marginTop: 10, color: "var(--text)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 21, lineHeight: 1.45 }}>
            # Writing helper<br />- Use plain language<br />- Keep it under 3 sentences
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 570, width: 410, height: 315, padding: "23px 25px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 19, fontWeight: 700, letterSpacing: 1.5 }}>VARIABLE USER REQUEST</div>
        <div style={{ marginTop: 14, color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>THIS TIME</div>
        <div style={{ marginTop: 7, fontSize: 30, lineHeight: 1.25, fontWeight: 700 }}>“Explain photosynthesis simply.”</div>
        <div style={{ marginTop: 22, color: "var(--muted)", fontSize: 23, lineHeight: 1.3 }}>Next time: “Explain gravity simply.”</div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 565, top: 230, width: 550, height: 655, padding: 28, boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 24, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ marginTop: 23, color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 1.5 }}>PUTS BOTH INTO THE REQUEST</div>
        <div style={{ position: "absolute", left: 28, top: 120, width: 494, height: 120, padding: "21px 22px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 12, background: "var(--inset)", opacity: appear(1.9) }}>
          <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700 }}>REUSABLE INSTRUCTIONS</div>
          <div style={{ marginTop: 8, color: "var(--text)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 24 }}>writing-helper.md</div>
        </div>
        <div style={{ position: "absolute", left: 28, top: 365, width: 494, height: 120, padding: "21px 22px", boxSizing: "border-box", borderRadius: 12, background: "var(--panel)", color: "var(--text)", opacity: appear(3.2) }}>
          <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700 }}>CURRENT REQUEST</div>
          <div style={{ marginTop: 8, color: "var(--text)", fontSize: 26, fontWeight: 700 }}>Photosynthesis…</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1235, top: 300, width: 305, height: 585, padding: 28, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 23, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 34, color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 1, opacity: appear(6) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 12, color: "var(--accent)", fontSize: 31, lineHeight: 1.3, fontWeight: 700, opacity: appear(6) }}>“Plants use sunlight to make food.”</div>
      </div>

      <FlowArrow x1={510} y1={385} x2={555} y2={385} timings={[[1.1, 1.9]]} />
      <FlowArrow x1={510} y1={660} x2={555} y2={660} timings={[[2.4, 3.2]]} />
      <FlowArrow x1={1115} y1={510} x2={1225} y2={510} timings={[[4.9, 5.8]]} />
      <div style={{ position: "absolute", left: 1115, top: 446, width: 110, color: "var(--accent)", fontSize: 15, lineHeight: 1.3, fontWeight: 700, textAlign: "center", opacity: appear(4.9) }}>
        INSTRUCTIONS<br />+ REQUEST
      </div>

    </>
  );
};

export const InstructionsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Instructions</div>
    <InstructionsFlow />
  </AbsoluteFill>
);
