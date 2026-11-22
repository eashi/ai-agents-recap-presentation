import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const InstructionsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 330, width: 375, height: 220, padding: 23, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>MARKDOWN FILE</div>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>REUSE EACH TIME</div>
        </div>
        <div style={{ marginTop: 16, padding: "13px 15px", borderRadius: 11, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17, fontWeight: 700 }}>writing-helper.md</div>
          <div style={{ marginTop: 9, color: "var(--text)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17, lineHeight: 1.45 }}>
            # Writing helper<br />- Use plain language<br />- Keep it under 3 sentences
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 575, width: 375, height: 170, padding: "21px 23px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>VARIABLE USER REQUEST</div>
        <div style={{ marginTop: 12, color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>THIS TIME</div>
        <div style={{ marginTop: 4, fontSize: 23, lineHeight: 1.2, fontWeight: 700 }}>“Explain photosynthesis simply.”</div>
        <div style={{ marginTop: 9, color: "var(--muted)", fontSize: 16 }}>Next time: “Explain gravity simply.”</div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 565, top: 330, width: 515, height: 390, padding: 25, boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ marginTop: 23, color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1.5 }}>PUTS BOTH INTO THE REQUEST</div>
        <div style={{ position: "absolute", left: 25, top: 115, width: 465, height: 75, padding: "17px 19px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 12, background: "var(--inset)", opacity: appear(1.9) }}>
          <span style={{ color: "var(--accent)", fontSize: 17, fontWeight: 700 }}>REUSABLE INSTRUCTIONS</span>
          <span style={{ float: "right", color: "var(--text)", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 17 }}>writing-helper.md</span>
        </div>
        <div style={{ position: "absolute", left: 25, top: 212, width: 465, height: 75, padding: "17px 19px", boxSizing: "border-box", borderRadius: 12, background: "var(--panel)", color: "var(--text)", opacity: appear(3.2) }}>
          <span style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700 }}>CURRENT REQUEST</span>
          <span style={{ float: "right", color: "var(--text)", fontSize: 17, fontWeight: 700 }}>Photosynthesis…</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 385, width: 310, height: 270, padding: 25, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 28, color: "var(--muted)", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(6) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 10, color: "var(--accent)", fontSize: 24, lineHeight: 1.3, fontWeight: 700, opacity: appear(6) }}>“Plants use sunlight to make food.”</div>
      </div>

      <FlowArrow x1={475} y1={439} x2={555} y2={439} timings={[[1.1, 1.9]]} />
      <FlowArrow x1={475} y1={659} x2={555} y2={659} timings={[[2.4, 3.2]]} />
      <FlowArrow x1={1080} y1={519} x2={1180} y2={519} timings={[[4.9, 5.8]]} />
      <div style={{ position: "absolute", left: 1080, top: 455, width: 110, color: "var(--accent)", fontSize: 14, lineHeight: 1.3, fontWeight: 700, textAlign: "center", opacity: appear(4.9) }}>
        INSTRUCTIONS<br />+ REQUEST
      </div>

    </>
  );
};

export const InstructionsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 05
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Instructions</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>A reusable Markdown file can replace repeated prompt text.</div>
    <InstructionsFlow />
  </AbsoluteFill>
);
