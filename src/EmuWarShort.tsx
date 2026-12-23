import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";

// Karakter Tentara Blocky ala Roblox
const BlockySoldier: React.FC<{ position: [number, number, number]; frame: number }> = ({
  position,
  frame,
}) => {
  const walk = Math.sin(frame * 0.25) * 0.45;
  const bounce = Math.abs(Math.sin(frame * 0.25)) * 0.08;

  return (
    <group position={[position[0], position[1] + bounce, position[2]]} rotation={[0, 0.55, 0]}>
      {/* Kaki kiri & kanan */}
      <mesh position={[-0.28, 0.5, 0]} rotation={[walk, 0, 0]}>
        <boxGeometry args={[0.42, 1.0, 0.42]} />
        <meshStandardMaterial color="#3B4D2B" />
      </mesh>
      <mesh position={[0.28, 0.5, 0]} rotation={[-walk, 0, 0]}>
        <boxGeometry args={[0.42, 1.0, 0.42]} />
        <meshStandardMaterial color="#3B4D2B" />
      </mesh>

      {/* Badan (Torso) */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.0, 1.05, 0.55]} />
        <meshStandardMaterial color="#556B2F" />
      </mesh>
      {/* Sabuk */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[1.03, 0.16, 0.58]} />
        <meshStandardMaterial color="#2C221E" />
      </mesh>

      {/* Tangan kiri */}
      <mesh position={[-0.75, 1.5, 0]} rotation={[-walk * 0.7, 0, 0]}>
        <boxGeometry args={[0.38, 0.95, 0.38]} />
        <meshStandardMaterial color="#556B2F" />
      </mesh>
      {/* Tangan kanan (pegang senapan blok) */}
      <group position={[0.75, 1.6, 0]} rotation={[-1.2, 0, 0]}>
        <mesh position={[0, -0.35, 0]}>
          <boxGeometry args={[0.38, 0.95, 0.38]} />
          <meshStandardMaterial color="#556B2F" />
        </mesh>
        {/* Senapan blok sederhana */}
        <mesh position={[0, -0.85, 0.35]}>
          <boxGeometry args={[0.16, 0.18, 1.25]} />
          <meshStandardMaterial color="#222222" />
        </mesh>
        <mesh position={[0, -0.82, 0.1]}>
          <boxGeometry args={[0.18, 0.24, 0.45]} />
          <meshStandardMaterial color="#6D4C41" />
        </mesh>
      </group>

      {/* Kepala kotak ala Roblox */}
      <mesh position={[0, 2.42, 0]}>
        <boxGeometry args={[0.76, 0.76, 0.76]} />
        <meshStandardMaterial color="#F1C27D" />
      </mesh>
      {/* Mata & alis tegas (bingung/kaget) */}
      <mesh position={[-0.16, 2.48, 0.39]}>
        <boxGeometry args={[0.12, 0.16, 0.04]} />
        <meshStandardMaterial color="#1E1E1E" />
      </mesh>
      <mesh position={[0.16, 2.48, 0.39]}>
        <boxGeometry args={[0.12, 0.16, 0.04]} />
        <meshStandardMaterial color="#1E1E1E" />
      </mesh>
      <mesh position={[0, 2.26, 0.39]}>
        <boxGeometry args={[0.26, 0.09, 0.04]} />
        <meshStandardMaterial color="#1E1E1E" />
      </mesh>

      {/* Helm tentara */}
      <mesh position={[0, 2.86, 0]}>
        <boxGeometry args={[0.92, 0.3, 0.92]} />
        <meshStandardMaterial color="#4A5D23" />
      </mesh>
      <mesh position={[0, 2.74, 0]}>
        <boxGeometry args={[1.08, 0.09, 1.08]} />
        <meshStandardMaterial color="#3B4D2B" />
      </mesh>
    </group>
  );
};

// Burung Emu Blocky 3D ala Roblox
const BlockyEmu: React.FC<{
  position: [number, number, number];
  frame: number;
  offset?: number;
  rotY?: number;
}> = ({ position, frame, offset = 0, rotY = -0.6 }) => {
  const t = frame * 0.35 + offset;
  const run = Math.sin(t) * 0.65;
  const hop = Math.abs(Math.sin(t)) * 0.25;
  const bob = Math.sin(t * 0.8) * 0.12;

  return (
    <group
      position={[position[0], position[1] + hop, position[2]]}
      rotation={[0, rotY, 0]}
    >
      {/* Kaki panjang */}
      <mesh position={[-0.22, 0.6, 0]} rotation={[run, 0, 0]}>
        <boxGeometry args={[0.16, 1.2, 0.16]} />
        <meshStandardMaterial color="#C85A32" />
      </mesh>
      <mesh position={[0.22, 0.6, 0]} rotation={[-run, 0, 0]}>
        <boxGeometry args={[0.16, 1.2, 0.16]} />
        <meshStandardMaterial color="#C85A32" />
      </mesh>

      {/* Badan berbulu kotak */}
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[0.95, 0.82, 1.25]} />
        <meshStandardMaterial color="#5C4033" />
      </mesh>
      {/* Ekor kecil */}
      <mesh position={[0, 1.55, -0.7]}>
        <boxGeometry args={[0.55, 0.42, 0.35]} />
        <meshStandardMaterial color="#4A3226" />
      </mesh>

      {/* Leher & kepala */}
      <group position={[0, 1.85, 0.48]} rotation={[bob, 0, 0]}>
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[0.3, 1.15, 0.3]} />
          <meshStandardMaterial color="#5C4033" />
        </mesh>
        {/* Kepala */}
        <mesh position={[0, 1.25, 0.08]}>
          <boxGeometry args={[0.48, 0.46, 0.54]} />
          <meshStandardMaterial color="#5C4033" />
        </mesh>
        {/* Paruh */}
        <mesh position={[0, 1.18, 0.5]}>
          <boxGeometry args={[0.26, 0.14, 0.36]} />
          <meshStandardMaterial color="#F2C94C" />
        </mesh>
        {/* Mata besar */}
        <mesh position={[-0.25, 1.32, 0.18]}>
          <boxGeometry args={[0.04, 0.14, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.25, 1.32, 0.18]}>
          <boxGeometry args={[0.04, 0.14, 0.14]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[-0.27, 1.32, 0.21]}>
          <boxGeometry args={[0.03, 0.07, 0.07]} />
          <meshStandardMaterial color="#1E1E1E" />
        </mesh>
        <mesh position={[0.27, 1.32, 0.21]}>
          <boxGeometry args={[0.03, 0.07, 0.07]} />
          <meshStandardMaterial color="#1E1E1E" />
        </mesh>
      </group>
    </group>
  );
};

// Awan & pohon gurun kotak sederhana
const BlockyTree: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.8, 0]}>
      <boxGeometry args={[0.4, 1.6, 0.4]} />
      <meshStandardMaterial color="#6D4C41" />
    </mesh>
    <mesh position={[0, 1.9, 0]}>
      <boxGeometry args={[1.6, 0.9, 1.6]} />
      <meshStandardMaterial color="#6B8E23" />
    </mesh>
    <mesh position={[0, 2.55, 0]}>
      <boxGeometry args={[1.0, 0.65, 1.0]} />
      <meshStandardMaterial color="#82A82E" />
    </mesh>
  </group>
);

const Scene3DContent: React.FC<{ frame: number }> = ({ frame }) => {
  // Kamera muter pelan biar kerasa 3D banget
  const angle = interpolate(frame, [0, 180], [-0.45, 0.45]);
  const camX = Math.sin(angle) * 7.8;
  const camZ = Math.cos(angle) * 7.8;

  // Emu berlari mendekat dan memutari tentara
  const emuRunZ = interpolate(frame, [0, 180], [-2.5, 2.0]);

  return (
    <group rotation={[0, -angle * 0.65, 0]} position={[0, -1.2, 0]}>
      {/* Cahaya */}
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 12, 8]} intensity={1.1} />
      <directionalLight position={[-6, 4, -6]} intensity={0.35} color="#FFD28E" />

      {/* Pulau / tanah gurun Australia */}
      <mesh position={[0, -0.4, 0]}>
        <boxGeometry args={[11, 0.8, 9]} />
        <meshStandardMaterial color="#E6B87A" />
      </mesh>
      <mesh position={[0, -1.1, 0]}>
        <boxGeometry args={[11, 0.7, 9]} />
        <meshStandardMaterial color="#B86B35" />
      </mesh>

      {/* Pagar kayu patah */}
      <mesh position={[-3.2, 0.45, -1.6]}>
        <boxGeometry args={[0.25, 0.9, 0.25]} />
        <meshStandardMaterial color="#5D4037" />
      </mesh>
      <mesh position={[3.2, 0.45, -1.6]}>
        <boxGeometry args={[0.25, 0.9, 0.25]} />
        <meshStandardMaterial color="#5D4037" />
      </mesh>

      {/* Pohon kotak dekorasi */}
      <BlockyTree position={[-3.8, 0, -2.5]} />
      <BlockyTree position={[3.9, 0, -2.2]} />

      {/* Tentara Roblox */}
      <BlockySoldier position={[-1.4, 0, 1.0]} frame={frame} />

      {/* 2 Emu Roblox lari-lari */}
      <BlockyEmu position={[1.5, 0, emuRunZ]} frame={frame} offset={0} rotY={-0.3} />
      <BlockyEmu position={[2.6, 0, emuRunZ - 2.0]} frame={frame} offset={2.2} rotY={-0.6} />

      {/* Indikator debug posisi kamera */}
      <group position={[camX * 0, 0, camZ * 0]} />
    </group>
  );
};

export const EmuWarShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titlePop = spring({ frame, fps, config: { damping: 12 } });
  const stampDelay = 95;
  const stampSpring = spring({
    frame: Math.max(0, frame - stampDelay),
    fps,
    config: { damping: 9, stiffness: 220 },
  });
  const stampScale = interpolate(stampSpring, [0, 1], [2.5, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #5EC8F2 0%, #B8E7FA 55%, #F4E4C1 100%)",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Kanvas 3D Three.js */}
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 3.2, 8.6], fov: 48 }}
      >
        <Scene3DContent frame={frame} />
      </ThreeCanvas>

      {/* Header 2D overlay */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: "50%",
          transform: `translateX(-50%) scale(${titlePop})`,
          textAlign: "center",
          width: "90%",
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#1E1E1E",
            color: "#F2C94C",
            padding: "14px 36px",
            borderRadius: 999,
            fontSize: 36,
            fontWeight: 900,
            letterSpacing: 3,
            marginBottom: 18,
          }}
        >
          1932 • AUSTRALIA
        </div>
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: "#1E1E1E",
            lineHeight: 1.04,
            textShadow: "0 6px 0 #FFFFFF",
          }}
        >
          THE GREAT
          <br />
          EMU WAR
        </div>
      </div>

      {/* Stempel 2D jatuh di detik ke-3 */}
      {frame >= stampDelay && (
        <div
          style={{
            position: "absolute",
            bottom: 300,
            left: "50%",
            transform: `translateX(-50%) scale(${stampScale}) rotate(-8deg)`,
            border: "12px solid #D63031",
            color: "#D63031",
            backgroundColor: "rgba(255,255,255,0.92)",
            padding: "18px 46px",
            borderRadius: 22,
            fontSize: 74,
            fontWeight: 900,
            letterSpacing: 4,
            boxShadow: "0 14px 28px rgba(0,0,0,0.22)",
            whiteSpace: "nowrap",
          }}
        >
          BIRDS WON
        </div>
      )}
    </AbsoluteFill>
  );
};
