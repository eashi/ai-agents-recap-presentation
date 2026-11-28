import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const StoryOpeningSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const secondLineOpacity = interpolate(frame, [18, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        background: "var(--slide)",
        color: "var(--text)",
        fontFamily: '"Georgia", "Times New Roman", serif',
        textAlign: "center",
      }}
    >
      <div style={{ color: "var(--accent)", fontSize: 88, fontWeight: 700 }}>
        Once Upon a time...
      </div>
      <div
        style={{
          marginTop: 28,
          color: "var(--muted)",
          fontSize: 60,
          opacity: secondLineOpacity,
        }}
      >
        ...1000 days ago
      </div>
    </AbsoluteFill>
  );
};
