import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

const SkillsFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 275, width: 300, height: 600, padding: 22, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>USER</div>
        <div style={{ position: "absolute", left: 20, top: 66, width: 256, height: 130, padding: "16px", boxSizing: "border-box", borderRadius: 11, background: "var(--inset)", opacity: appear(0.2) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>REQUEST</div>
          <div style={{ marginTop: 10, fontSize: 24, lineHeight: 1.25, fontWeight: 700 }}>“Summarize this PDF.”</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 315, width: 256, height: 210, padding: "16px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 11, opacity: appear(9) }}>
          <div style={{ color: "var(--muted)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>FINAL ANSWER</div>
          <div style={{ marginTop: 11, color: "var(--accent)", fontSize: 23, lineHeight: 1.3, fontWeight: 700 }}>“Revenue grew 12%; costs stayed flat.”</div>
        </div>
      </div>

      <div className="strong-panel" style={{ position: "absolute", left: 485, top: 275, width: 565, height: 600, padding: 23, boxSizing: "border-box", borderRadius: 20, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
        <div className="box-title" style={{ color: "var(--accent)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>HARNESS</div>
        <div style={{ position: "absolute", left: 23, top: 62, width: 519, height: 172, padding: "13px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 11, background: "var(--inset)", opacity: appear(1) }}>
          <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 700, letterSpacing: 0.8 }}>1 · PROBE SKILLS, SEND CATALOG + REQUEST</div>
          <div style={{ marginTop: 8, fontFamily: mono, fontSize: 15, lineHeight: 1.45, fontWeight: 700, whiteSpace: "pre-line" }}>{`pdf · Extract and summarize PDFs\nexcel · Edit spreadsheets\nbrand-voice · Match company tone`}</div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 15, lineHeight: 1.2 }}>Reads only name + description. Full files stay unloaded.</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 246, width: 519, height: 110, padding: "13px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 11, background: "var(--inset)", opacity: appear(4.6) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>2 · LOAD THE SKILL THE MODEL CHOSE</div>
          <div style={{ marginTop: 9, fontFamily: mono, fontSize: 18, fontWeight: 700 }}>skills/pdf/SKILL.md</div>
          <div style={{ marginTop: 7, color: "var(--muted)", fontSize: 16 }}>Full instructions read only now</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 368, width: 519, height: 90, padding: "13px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 11, background: "var(--inset)", opacity: appear(5.5) }}>
          <div style={{ color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1 }}>3 · SEND HISTORY + SKILL INSTRUCTIONS</div>
          <div style={{ marginTop: 8, fontSize: 17, fontWeight: 700 }}>Request + load_skill call + pdf steps</div>
        </div>
        <div style={{ position: "absolute", left: 23, top: 470, width: 519, height: 96, padding: "37px 15px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 11, background: "var(--inset)", color: "var(--accent)", fontSize: 14, fontWeight: 700, letterSpacing: 1, opacity: appear(7.7) }}>
          4 · ROUTE THE MODEL’S FINAL ANSWER TO THE USER
        </div>
      </div>

      <div style={{ position: "absolute", left: 1130, top: 275, width: 370, height: 600, padding: 20, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div className="box-title" style={{ color: "var(--muted)", fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>MODEL</div>
        <div style={{ position: "absolute", left: 20, top: 58, width: 326, height: 150, padding: "12px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(2.8) * (1 - appear(5.35)) }}>
          <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 700, letterSpacing: 0.6 }}>INPUT 1 · REQUEST + SKILL CATALOG</div>
          <div style={{ marginTop: 6, fontSize: 16, fontWeight: 700 }}>Summarize this PDF.</div>
          <div style={{ marginTop: 6, color: "var(--muted)", fontFamily: mono, fontSize: 14, lineHeight: 1.3, fontWeight: 700, whiteSpace: "pre-line" }}>{`pdf: Extract and summarize PDFs\nexcel: Edit spreadsheets\nbrand-voice: Match company tone`}</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 220, width: 326, height: 90, padding: "11px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(3.5) * (1 - appear(5.35)) }}>
          <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT 1 · MODEL CHOOSES A SKILL</div>
          <div style={{ marginTop: 9, color: "var(--text)", fontFamily: mono, fontSize: 17, fontWeight: 700 }}>load_skill("pdf")</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 346, width: 326, height: 130, padding: "11px 13px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(6.2) }}>
          <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 700, letterSpacing: 0.6 }}>INPUT 2 · HISTORY + SKILL FILE</div>
          <div style={{ marginTop: 6, fontSize: 14, lineHeight: 1.25, fontWeight: 700, whiteSpace: "pre-line" }}>{`User: “Summarize this PDF.”\nAssistant call: load_skill(pdf)\nSkill result (pdf/SKILL.md):\n  extract text, list key points\nAvailable: pdf, excel, brand-voice`}</div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 480, width: 326, height: 96, padding: "11px 13px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(6.9) }}>
          <div style={{ color: "var(--muted)", fontSize: 13, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT 2 · FINAL ANSWER</div>
          <div style={{ marginTop: 5, color: "var(--accent)", fontSize: 16, lineHeight: 1.15, fontWeight: 700 }}>“Revenue grew 12%; costs stayed flat.”</div>
        </div>
      </div>

      <FlowArrow x1={400} y1={410} x2={485} y2={410} timings={[[0.5, 1.1]]} />
      <FlowArrow x1={1050} y1={410} x2={1130} y2={410} timings={[[2.4, 3]]} end={5.35} />
      <FlowArrow x1={1130} y1={540} x2={1050} y2={540} timings={[[3.6, 4.2]]} end={5.35} />
      <FlowArrow x1={1050} y1={667} x2={1130} y2={667} timings={[[5.7, 6.3]]} />
      <FlowArrow x1={1130} y1={797} x2={1050} y2={797} timings={[[7, 7.6]]} />
      <FlowArrow x1={485} y1={695} x2={400} y2={695} timings={[[8.5, 9]]} />
    </>
  );
};

export const SkillsSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div className="slide-title">Skills</div>
    <SkillsFlow />
  </AbsoluteFill>
);
