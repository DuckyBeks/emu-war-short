import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const COLORS = {
  sand: "#F4E4C1",
  sandDark: "#E6CFA0",
  terracotta: "#C85A32",
  olive: "#4A5D23",
  yellow: "#F2C94C",
  charcoal: "#1E1E1E",
  red: "#D63031",
  white: "#FFFFFF",
};

const TimelineBadge: React.FC<{ label: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: "50%",
        transform: `translateX(-50%) scale(${enter})`,
        backgroundColor: COLORS.charcoal,
        color: COLORS.yellow,
        padding: "16px 38px",
        borderRadius: 999,
        fontSize: 38,
        fontWeight: 900,
        letterSpacing: 3,
        boxShadow: "0 10px 0 rgba(0,0,0,0.18)",
        zIndex: 10,
      }}
    >
      {label}
    </div>
  );
};

const Stamp: React.FC<{ text: string; color: string; delay?: number }> = ({
  text,
  color,
  delay = 25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 10, stiffness: 200 },
  });
  const scale = interpolate(s, [0, 1], [2.4, 1]);
  const opacity = frame >= delay ? 1 : 0;

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) rotate(-10deg)`,
        border: `12px solid ${color}`,
        color,
        padding: "18px 42px",
        fontSize: 72,
        fontWeight: 900,
        letterSpacing: 4,
        borderRadius: 20,
        backgroundColor: "rgba(244,228,193,0.92)",
        boxShadow: "0 12px 24px rgba(0,0,0,0.18)",
        textAlign: "center",
      }}
    >
      {text}
    </div>
  );
};

// Scene 1: Hook (0 - 3s)
const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 70px",
        gap: 36,
      }}
    >
      <TimelineBadge label="1932 • AUSTRALIA" />

      <div
        style={{
          transform: `scale(${pop})`,
          textAlign: "center",
          fontWeight: 900,
          color: COLORS.charcoal,
          lineHeight: 1.08,
        }}
      >
        <div style={{ fontSize: 92 }}>AUSTRALIA</div>
        <div
          style={{
            fontSize: 56,
            color: COLORS.terracotta,
            margin: "14px 0",
          }}
        >
          VS
        </div>
        <div style={{ fontSize: 82 }}>FLIGHTLESS BIRDS</div>
      </div>

      <div style={{ marginTop: 24 }}>
        <Stamp text="BIRDS WON" color={COLORS.red} delay={30} />
      </div>
    </AbsoluteFill>
  );
};

// Scene 2: Setup & Map (3 - 7s)
const SceneSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame, fps, config: { damping: 14 } });
  const pinDrop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10 },
  });
  const count = Math.round(
    interpolate(frame, [10, 75], [0, 20000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 70px",
        gap: 40,
      }}
    >
      <TimelineBadge label="NOV 1932 • CAMPION" />

      <div
        style={{
          position: "relative",
          width: 760,
          height: 580,
          transform: `scale(${cardPop})`,
          backgroundColor: COLORS.sandDark,
          borderRadius: 36,
          border: `8px solid ${COLORS.charcoal}`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: "0 18px 0 rgba(30,30,30,0.16)",
        }}
      >
        {/* Peta Australia sederhana */}
        <svg viewBox="0 0 400 320" width={620} height={480}>
          <path
            d="M 48 165 L 68 102 L 122 86 L 155 58 L 210 62 L 245 38 L 278 65 L 330 82 L 360 135 L 352 195 L 315 245 L 255 258 L 210 225 L 150 228 L 88 250 L 55 215 Z"
            fill={COLORS.olive}
            stroke={COLORS.charcoal}
            strokeWidth={8}
            strokeLinejoin="round"
          />
        </svg>

        {/* Pin lokasi Western Australia */}
        <div
          style={{
            position: "absolute",
            left: 195,
            top: 295,
            transform: `translate(-50%, -100%) scale(${pinDrop})`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              backgroundColor: COLORS.red,
              border: `6px solid ${COLORS.white}`,
              boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
              margin: "0 auto",
            }}
          />
          <div
            style={{
              marginTop: 8,
              backgroundColor: COLORS.charcoal,
              color: COLORS.white,
              padding: "6px 14px",
              borderRadius: 10,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            WESTERN AUSTRALIA
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: COLORS.white,
          border: `8px solid ${COLORS.charcoal}`,
          borderRadius: 28,
          padding: "30px 56px",
          textAlign: "center",
          boxShadow: "0 14px 0 rgba(30,30,30,0.16)",
        }}
      >
        <div
          style={{
            fontSize: 104,
            fontWeight: 900,
            color: COLORS.terracotta,
            lineHeight: 1,
          }}
        >
          {count.toLocaleString()}
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: COLORS.charcoal,
            marginTop: 10,
          }}
        >
          EMUS INVADED FARMS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 3: Scoreboard (7 - 11s)
const SceneScoreboard: React.FC = () => {
  const frame = useCurrentFrame();
  const bullets = Math.round(
    interpolate(frame, [5, 65], [0, 9860], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const emus = Math.round(
    interpolate(frame, [5, 65], [0, 986], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const punchOpacity = interpolate(frame, [70, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 70px",
        gap: 36,
      }}
    >
      <TimelineBadge label="DEC 10, 1932 • RESULTS" />

      <div
        style={{
          width: "100%",
          backgroundColor: COLORS.charcoal,
          color: COLORS.white,
          borderRadius: 36,
          padding: "56px 48px",
          display: "flex",
          flexDirection: "column",
          gap: 36,
          boxShadow: "0 18px 0 rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, color: COLORS.yellow, fontWeight: 800 }}>
            BULLETS FIRED
          </div>
          <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1.05 }}>
            {bullets.toLocaleString()}
          </div>
        </div>

        <div
          style={{
            height: 6,
            backgroundColor: "rgba(255,255,255,0.18)",
            borderRadius: 99,
          }}
        />

        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, color: COLORS.terracotta, fontWeight: 800 }}>
            EMUS CONFIRMED
          </div>
          <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1.05 }}>
            {emus.toLocaleString()}
          </div>
        </div>
      </div>

      <div
        style={{
          opacity: punchOpacity,
          backgroundColor: COLORS.yellow,
          color: COLORS.charcoal,
          border: `8px solid ${COLORS.charcoal}`,
          borderRadius: 24,
          padding: "22px 44px",
          fontSize: 48,
          fontWeight: 900,
          textAlign: "center",
        }}
      >
        ≈ 10 BULLETS PER BIRD
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: Plot Twist (11 - 15s)
const SceneTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 } });
  const bounties = Math.round(
    interpolate(frame, [10, 65], [0, 57000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 70px",
        gap: 36,
      }}
    >
      <TimelineBadge label="1934 • PLOT TWIST" />

      <div
        style={{
          transform: `scale(${pop})`,
          textAlign: "center",
          fontSize: 54,
          fontWeight: 900,
          color: COLORS.charcoal,
          lineHeight: 1.2,
        }}
      >
        THEY STOPPED SENDING
        <br />
        THE ARMY & PAID FARMERS
      </div>

      <div
        style={{
          backgroundColor: COLORS.olive,
          color: COLORS.white,
          border: `8px solid ${COLORS.charcoal}`,
          borderRadius: 32,
          padding: "38px 60px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 900, lineHeight: 1 }}>
          {bounties.toLocaleString()}
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, marginTop: 12 }}>
          BOUNTIES IN 6 MONTHS
        </div>
      </div>

      <Stamp text="FOLLOW FOR MORE" color={COLORS.olive} delay={55} />
    </AbsoluteFill>
  );
};

export const EmuWarShort: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.sand,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        backgroundImage:
          "radial-gradient(rgba(30,30,30,0.08) 2px, transparent 2px)",
        backgroundSize: "40px 40px",
      }}
    >
      <Sequence from={0} durationInFrames={90}>
        <SceneHook />
      </Sequence>

      <Sequence from={90} durationInFrames={120}>
        <SceneSetup />
      </Sequence>

      <Sequence from={210} durationInFrames={120}>
        <SceneScoreboard />
      </Sequence>

      <Sequence from={330} durationInFrames={120}>
        <SceneTwist />
      </Sequence>
    </AbsoluteFill>
  );
};
