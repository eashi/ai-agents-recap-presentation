import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FlowArrow } from "./FlowArrow";

const HostedHarnessFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = (start: number) => interpolate(frame, [start * fps, (start + 0.35) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <div style={{ position: "absolute", left: 100, top: 350, width: 320, height: 390, padding: 18, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 20, background: "var(--panel)" }}>
        <div style={{ color: "var(--muted)", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>YOUR APPLICATION</div>
        <div style={{ position: "absolute", left: 16, top: 58, width: 284, height: 138, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "var(--inset)", opacity: appear(0.25) }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>REQUEST · SENT REMOTELY</div>
          <div style={{ marginTop: 7, fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>“Summarize this support ticket: my shipment is late; when will it arrive?”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 222, width: 284, height: 120, padding: "12px 13px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 10, opacity: appear(6.25) }}>
          <div style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>REPLY · RECEIVED</div>
          <div style={{ marginTop: 7, color: "var(--accent)", fontSize: 17, lineHeight: 1.25, fontWeight: 700 }}>“The shipment is delayed; the customer needs an updated ETA.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 490, top: 315, width: 1010, height: 445, boxSizing: "border-box", border: "3px dashed var(--decorative)", borderRadius: 24, background: "var(--boundary)" }}>
        <div style={{ position: "absolute", left: 26, top: 17, color: "var(--accent)", fontSize: 17, fontWeight: 700, letterSpacing: 1.3 }}>HOSTED AGENT SERVICE</div>
        <div style={{ position: "absolute", right: 27, top: 19, color: "var(--muted)", fontSize: 14, fontWeight: 700 }}>REMOTE ENDPOINT · MANAGED RUNTIME</div>

        <div className="strong-panel" style={{ position: "absolute", left: 38, top: 75, width: 500, height: 310, padding: 20, boxSizing: "border-box", borderRadius: 18, background: "var(--panel-strong)", color: "var(--text)", boxShadow: "0 12px 30px var(--shadow)" }}>
          <div style={{ color: "var(--accent)", fontSize: 18, fontWeight: 700, letterSpacing: 1.4 }}>HOSTED HARNESS</div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 15, fontWeight: 700 }}>Coordinates the request and model call</div>
          <div style={{ position: "absolute", left: 20, top: 91, width: 460, height: 78, padding: "10px 12px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(0.7) }}>
            <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>MANAGED ORCHESTRATION</div>
            <div style={{ display: "flex", gap: 8, marginTop: 9 }}>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "var(--panel)", fontSize: 13, fontWeight: 700 }}>Instructions</div>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "var(--panel)", fontSize: 13, fontWeight: 700 }}>Session</div>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "var(--panel)", fontSize: 13, fontWeight: 700 }}>Tool access</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 20, top: 184, width: 460, height: 91, padding: "11px 12px", boxSizing: "border-box", border: "1px solid var(--accent)", borderRadius: 9, background: "var(--inset)", opacity: appear(1.35) }}>
            <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>MODEL REQUEST</div>
            <div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.25, fontWeight: 700 }}>Combines the task with the context the model needs.</div>
          </div>
        </div>

        <div style={{ position: "absolute", left: 630, top: 95, width: 340, height: 280, padding: 17, boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 18, background: "var(--panel)" }}>
          <div style={{ color: "var(--accent)", fontSize: 17, fontWeight: 700, letterSpacing: 1.2 }}>MODEL</div>
          <div style={{ position: "absolute", left: 16, top: 54, width: 304, height: 93, padding: "10px 11px", boxSizing: "border-box", borderRadius: 9, background: "var(--inset)", opacity: appear(2.85) }}>
            <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 700, letterSpacing: 0.6 }}>INPUT</div>
            <div style={{ marginTop: 5, fontSize: 15, lineHeight: 1.25, fontWeight: 700 }}>Ticket details + “Summarize this support ticket.”</div>
          </div>
          <div style={{ position: "absolute", left: 16, top: 160, width: 304, height: 91, padding: "10px 11px", boxSizing: "border-box", border: "2px solid var(--border)", borderRadius: 9, opacity: appear(4.35) }}>
            <div style={{ color: "var(--muted)", fontSize: 11, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT · EXAMPLE</div>
            <div style={{ marginTop: 5, color: "var(--accent)", fontSize: 16, lineHeight: 1.25, fontWeight: 700 }}>“Shipment delayed; customer asks for ETA.”</div>
          </div>
        </div>
      </div>

      <FlowArrow x1={420} y1={470.5} x2={528} y2={470.5} timings={[[0.9, 1.55]]} />
      <FlowArrow x1={528} y1={675.5} x2={420} y2={675.5} timings={[[5.65, 6.3]]} />
      <FlowArrow x1={1028} y1={490.5} x2={1120} y2={490.5} timings={[[2.25, 2.8]]} />
      <FlowArrow x1={1120} y1={560.5} x2={1028} y2={560.5} timings={[[4.85, 5.4]]} />

    </>
  );
};

export const HostedHarnessSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "var(--slide)", color: "var(--text)", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "var(--accent)", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "var(--decorative)" }}>/</span> 12
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Hosted Harness</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "var(--muted)", fontSize: 32 }}>Your app can call an agent runtime hosted as a service.</div>
    <HostedHarnessFlow />
  </AbsoluteFill>
);
