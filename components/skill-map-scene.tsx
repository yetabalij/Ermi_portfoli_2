"use client";

import { Html, Line, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import type { SkillGroupData } from "@/data/skills";

interface SkillMapSceneProps {
  groups: SkillGroupData[];
  selectedGroupId: string;
  onSelect: (groupId: string) => void;
}

function getEvidencePosition(
  group: SkillGroupData,
  index: number
): [number, number, number] {
  const [x, y, z] = group.mapPosition;
  const radius = Math.hypot(x, y);
  const radialX = x / radius;
  const radialY = y / radius;
  const tangentX = -radialY;
  const tangentY = radialX;
  const tangentOffset = (index - (group.evidence.length - 1) / 2) * 0.2;

  return [
    x + radialX * 0.27 + tangentX * tangentOffset,
    y + radialY * 0.27 + tangentY * tangentOffset,
    z + (index % 2 === 0 ? 0.12 : -0.12),
  ];
}

function SkillNodes({
  groups,
  selectedGroupId,
  onSelect,
}: SkillMapSceneProps) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 6]} intensity={1.8} />
      <pointLight position={[-3, 1, -2]} color="#6387f2" intensity={4} />

      <mesh>
        <torusGeometry args={[2.22, 0.006, 8, 128]} />
        <meshBasicMaterial color="#6387f2" transparent opacity={0.16} />
      </mesh>

      <mesh>
        <torusGeometry args={[0.38, 0.008, 8, 64]} />
        <meshBasicMaterial color="#f2d230" transparent opacity={0.38} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.22, 40, 40]} />
        <meshStandardMaterial
          color="#f2d230"
          emissive="#f2d230"
          emissiveIntensity={0.18}
          roughness={0.4}
        />
        <Html position={[0, 0.42, 0]} center distanceFactor={9}>
          <span className="whitespace-nowrap rounded-full border border-[#f2d230]/40 bg-[#1c203a]/95 px-3 py-1 text-[11px] font-semibold text-[#f2d230] shadow-lg">
            Ermias Tsegu
          </span>
        </Html>
      </mesh>

      {groups.map((group) => {
        const selected = group.id === selectedGroupId;
        const color = group.accent === "gold" ? "#f2d230" : "#6387f2";

        return (
          <group key={group.id}>
            <Line
              points={[[0, 0, 0], group.mapPosition]}
              color={color}
              lineWidth={1}
              transparent
              opacity={selected ? 0.68 : 0.22}
            />

            <group position={group.mapPosition} scale={selected ? 1.12 : 1}>
              {selected && (
                <mesh>
                  <torusGeometry args={[0.28, 0.012, 8, 48]} />
                  <meshBasicMaterial color={color} transparent opacity={0.7} />
                </mesh>
              )}
              <mesh
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect(group.id);
                }}
              >
                <sphereGeometry args={[0.15, 32, 32]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={selected ? 0.42 : 0.16}
                  roughness={0.38}
                />
                <Html position={[0, 0.3, 0]} center distanceFactor={9}>
                  <button
                    type="button"
                    aria-label={`Select ${group.title}`}
                    aria-pressed={selected}
                    onClick={() => onSelect(group.id)}
                    className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d230] ${
                      selected
                        ? "border-[#f2d230]/55 bg-[#1c203a] text-[#f2d230]"
                        : "border-white/15 bg-[#1c203a]/90 text-white hover:border-[#6387f2]/60"
                    }`}
                  >
                    {group.mapLabel}
                  </button>
                </Html>
              </mesh>
            </group>

            {group.evidence.map((item, index) => {
              const position = getEvidencePosition(group, index);
              return (
                <group key={`${group.id}-${item.title}`}>
                  <Line
                    points={[group.mapPosition, position]}
                    color={color}
                    lineWidth={1}
                    transparent
                    opacity={selected ? 0.45 : 0.16}
                  />
                  <mesh position={position}>
                    <sphereGeometry args={[0.055, 12, 12]} />
                    <meshStandardMaterial
                      color={color}
                      emissive={color}
                      emissiveIntensity={selected ? 0.35 : 0.12}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      })}

      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        target={[0, 0, 0]}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </>
  );
}

export default function SkillMapScene(props: SkillMapSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 52 }}
      dpr={[1, 1.5]}
      fallback={
        <div className="flex h-full items-center justify-center p-8 text-center text-sm text-muted-foreground">
          3D graphics are unavailable in this browser. Switch to list view to
          explore the same skills and evidence.
        </div>
      }
    >
      <SkillNodes {...props} />
    </Canvas>
  );
}
