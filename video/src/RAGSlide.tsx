import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const RAGFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 490, width: 350, height: 235, padding: 22, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>SHAREPOINT · ARTICLES</div>
        <div style={{ position: "absolute", left: 20, top: 61, width: 306, height: 84, padding: "13px 15px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 11, background: "var(--inset)" }}>
          <div style={{ color: "var(--accent)", fontSize: 19, fontWeight: 700 }}>Remote work policy</div>
          <div style={{ marginTop: 6, color: "var(--muted)", fontSize: 15 }}>Work arrangements and eligibility</div>
          <div style={{ position: "absolute", top: 11, right: 10, padding: "5px 7px", borderRadius: 6, background: "var(--accent)", color: "var(--accent-contrast)", fontSize: 11, fontWeight: 700, letterSpacing: 0.5, opacity: appear(3.1) }}>MATCHED</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 158, width: 306, height: 48, padding: "13px 15px", boxSizing: "border-box", border: "1px solid var(--border)", borderRadius: 10, color: "var(--muted)", fontSize: 17, fontWeight: 700 }}>
          Travel &amp; expenses
        </div>
      </div>

      <div style={{ position: "absolute", left: 100, top: 325, width: 350, height: 145, padding: "20px 22px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>USER QUESTION</div>
        <div style={{ marginTop: 12, fontSize: 25, lineHeight: 1.2, fontWeight: 700 }}>“How many days can I work remotely?”</div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 520, top: 295, width: 620, height: 435, padding: 24, boxSizing: "border-box", borderRadius: 22, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div style={{ color: "var(--accent)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 24, top: 70, width: 572, height: 72, padding: "13px 16px", boxSizing: "border-box", borderRadius: 11, background: "var(--panel)", color: "var(--text)", opacity: appear(1.35) }}>
          <div style={{ color: "var(--muted)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>CURRENT QUESTION</div>
          <div style={{ marginTop: 5, fontSize: 21, fontWeight: 700 }}>How many days can I work remotely?</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 157, width: 572, height: 48, padding: "13px 16px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 10, background: "var(--inset)", color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1, opacity: appear(2.35) }}>
          RETRIEVE A RELEVANT ARTICLE
        </div>
        <div style={{ position: "absolute", left: 24, top: 220, width: 572, height: 127, padding: "14px 16px", boxSizing: "border-box", border: "2px solid var(--accent)", borderRadius: 11, background: "var(--inset)", opacity: appear(4.05) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>RETRIEVED EXCERPT · ADDED TO CONTEXT</div>
          <div style={{ marginTop: 10, color: "var(--text)", fontSize: 21, lineHeight: 1.3, fontWeight: 700 }}>“Up to 2 days per week, with manager approval.”</div>
        </div>
        <div style={{ position: "absolute", left: 24, top: 365, width: 572, paddingTop: 10, borderTop: "1px solid var(--border)", color: "var(--accent)", fontSize: 16, fontWeight: 700, letterSpacing: 1, textAlign: "center", opacity: appear(4.65) }}>
          HARNESS SENDS QUESTION + EXCERPT → MODEL
        </div>
      </div>

      <div style={{ position: "absolute", left: 1190, top: 385, width: 310, height: 265, padding: 25, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 21, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ marginTop: 25, color: "var(--muted)", fontSize: 15, fontWeight: 700, letterSpacing: 1, opacity: appear(6.2) }}>EXAMPLE RESPONSE</div>
        <div style={{ marginTop: 9, color: "var(--accent)", fontSize: 24, lineHeight: 1.22, fontWeight: 700, opacity: appear(6.2) }}>“Up to 2 days a week, with manager approval.”</div>
        <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 14, opacity: appear(6.2) }}>Source: Remote work policy</div>
      </div>

      <FlowArrow x1={450} y1={397} x2={520} y2={401} timings={[[0.85, 1.55]]} />
      <FlowArrow x1={520} y1={476} x2={450} y2={580} timings={[[2.45, 3.05]]} />
      <FlowArrow x1={450} y1={625} x2={520} y2={578} timings={[[3.35, 4.1]]} />
      <FlowArrow x1={1140} y1={518} x2={1190} y2={518} timings={[[5.45, 6.05]]} />

    </>
  );
};

export const RAGSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 06
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>RAG</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>Retrieve relevant content, add it to context, then ask the model.</div>
    <RAGFlow />
  </AbsoluteFill>
);
