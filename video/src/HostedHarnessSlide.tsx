import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const HostedHarnessFlow: React.FC = () => {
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
      <div style={{ position: "absolute", left: 100, top: 350, width: 320, height: 390, padding: 18, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 20, background: "#ffffff" }}>
        <div style={{ color: "#425a69", fontSize: 17, fontWeight: 700, letterSpacing: 1.6 }}>YOUR APPLICATION</div>
        <div style={{ position: "absolute", left: 16, top: 58, width: 284, height: 138, padding: "12px 13px", boxSizing: "border-box", borderRadius: 10, background: "#edf4f1", opacity: appear(0.25) }}>
          <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>REQUEST · SENT REMOTELY</div>
          <div style={{ marginTop: 7, fontSize: 18, lineHeight: 1.25, fontWeight: 700 }}>“Summarize this support ticket: my shipment is late; when will it arrive?”</div>
        </div>
        <div style={{ position: "absolute", left: 16, top: 222, width: 284, height: 120, padding: "12px 13px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 10, opacity: appear(6.25) }}>
          <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>REPLY · RECEIVED</div>
          <div style={{ marginTop: 7, color: "#006b62", fontSize: 17, lineHeight: 1.25, fontWeight: 700 }}>“The shipment is delayed; the customer needs an updated ETA.”</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 490, top: 315, width: 1010, height: 445, boxSizing: "border-box", border: "3px dashed #8aa5a1", borderRadius: 24, background: "rgba(237,244,241,0.55)" }}>
        <div style={{ position: "absolute", left: 26, top: 17, color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1.3 }}>HOSTED AGENT SERVICE</div>
        <div style={{ position: "absolute", right: 27, top: 19, color: "#425a69", fontSize: 14, fontWeight: 700 }}>REMOTE ENDPOINT · MANAGED RUNTIME</div>

        <div style={{ position: "absolute", left: 38, top: 75, width: 500, height: 310, padding: 20, boxSizing: "border-box", borderRadius: 18, background: "#111a22", color: "#ffffff", boxShadow: "0 12px 30px rgba(23,42,58,0.12)" }}>
          <div style={{ color: "#9de2d1", fontSize: 18, fontWeight: 700, letterSpacing: 1.4 }}>HOSTED HARNESS</div>
          <div style={{ marginTop: 8, color: "#d2dedb", fontSize: 15, fontWeight: 700 }}>Coordinates the request and model call</div>
          <div style={{ position: "absolute", left: 20, top: 91, width: 460, height: 78, padding: "10px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(0.7) }}>
            <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>MANAGED ORCHESTRATION</div>
            <div style={{ display: "flex", gap: 8, marginTop: 9 }}>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "#263b42", fontSize: 13, fontWeight: 700 }}>Instructions</div>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "#263b42", fontSize: 13, fontWeight: 700 }}>Session</div>
              <div style={{ padding: "6px 10px", borderRadius: 6, background: "#263b42", fontSize: 13, fontWeight: 700 }}>Tool access</div>
            </div>
          </div>
          <div style={{ position: "absolute", left: 20, top: 184, width: 460, height: 91, padding: "11px 12px", boxSizing: "border-box", border: "1px solid #648c85", borderRadius: 9, background: "#1c2b33", opacity: appear(1.35) }}>
            <div style={{ color: "#9de2d1", fontSize: 11, fontWeight: 700, letterSpacing: 0.7 }}>MODEL REQUEST</div>
            <div style={{ marginTop: 6, fontSize: 15, lineHeight: 1.25, fontWeight: 700 }}>Combines the task with the context the model needs.</div>
          </div>
        </div>

        <div style={{ position: "absolute", left: 630, top: 95, width: 340, height: 280, padding: 17, boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 18, background: "#ffffff" }}>
          <div style={{ color: "#006b62", fontSize: 17, fontWeight: 700, letterSpacing: 1.2 }}>MODEL</div>
          <div style={{ position: "absolute", left: 16, top: 54, width: 304, height: 93, padding: "10px 11px", boxSizing: "border-box", borderRadius: 9, background: "#edf4f1", opacity: appear(2.85) }}>
            <div style={{ color: "#006b62", fontSize: 11, fontWeight: 700, letterSpacing: 0.6 }}>INPUT</div>
            <div style={{ marginTop: 5, fontSize: 15, lineHeight: 1.25, fontWeight: 700 }}>Ticket details + “Summarize this support ticket.”</div>
          </div>
          <div style={{ position: "absolute", left: 16, top: 160, width: 304, height: 91, padding: "10px 11px", boxSizing: "border-box", border: "2px solid #c6d4d0", borderRadius: 9, opacity: appear(4.35) }}>
            <div style={{ color: "#425a69", fontSize: 11, fontWeight: 700, letterSpacing: 0.6 }}>OUTPUT · EXAMPLE</div>
            <div style={{ marginTop: 5, color: "#006b62", fontSize: 16, lineHeight: 1.25, fontWeight: 700 }}>“Shipment delayed; customer asks for ETA.”</div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 420, top: 470, width: 108, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 517, top: 451, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 420, top: 675, width: 108, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 420, top: 657, color: "#425a69", fontSize: 24, fontWeight: 700 }}>←</div>
      <div style={{ position: "absolute", left: 1028, top: 490, width: 92, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1090, top: 472, color: "#425a69", fontSize: 24, fontWeight: 700 }}>→</div>
      <div style={{ position: "absolute", left: 1028, top: 560, width: 92, height: 3, background: "#8aa5a1" }} />
      <div style={{ position: "absolute", left: 1018, top: 542, color: "#425a69", fontSize: 24, fontWeight: 700 }}>←</div>

      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(0.9, 1.55, 420, 520, 464, "#006b62") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(2.25, 2.8, 1028, 1105, 484, "#006b62") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(4.85, 5.4, 1105, 1028, 554, "#b04a00") }} />
      <div style={{ position: "absolute", width: 13, height: 13, borderRadius: "50%", ...signal(5.65, 6.3, 520, 420, 669, "#b04a00") }} />

      <div style={{ position: "absolute", left: 100, top: 790, width: 1400, borderTop: "2px solid #c6d4d0", paddingTop: 14, fontSize: 19, fontWeight: 700, opacity: appear(7.5) }}>
        The service runs the harness; hosting, model options, and data handling vary by provider.
      </div>
    </>
  );
};

export const HostedHarnessSlide: React.FC = () => (
  <AbsoluteFill style={{ background: "#f6f7f2", color: "#172a3a", fontFamily: '"Arial", "Helvetica Neue", sans-serif' }}>
    <div style={{ position: "absolute", left: 100, top: 70, color: "#006b62", fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>
      DEMYSTIFYING AI AGENTS <span style={{ padding: "0 12px", color: "#8aa5a1" }}>/</span> 12
    </div>
    <div style={{ position: "absolute", left: 100, top: 120, fontSize: 82, fontWeight: 700, letterSpacing: -2 }}>Hosted Harness</div>
    <div style={{ position: "absolute", left: 103, top: 225, color: "#425a69", fontSize: 32 }}>Your app can call an agent runtime hosted as a service.</div>
    <HostedHarnessFlow />
  </AbsoluteFill>
);
