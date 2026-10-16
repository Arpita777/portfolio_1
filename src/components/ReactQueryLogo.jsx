import { Float } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const ReactQueryLogo = (props) => {
  const group = useRef();

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.6;
    group.current.rotation.z += delta * 0.25;
  });

  return (
    <Float speed={2} floatIntensity={1.5} rotationIntensity={0.5}>
      <group ref={group} {...props} scale={0.4}>
        {/* Outer rings (React Query's red) */}
        {[
          [Math.PI / 2.4, 0, 0],
          [-Math.PI / 2.4, 0, 0],
        ].map((rotation, i) => (
          <mesh key={`ring-${i}`} rotation={rotation}>
            <torusGeometry args={[1.6, 0.07, 16, 100]} />
            <meshStandardMaterial
              color="#ff4154"
              emissive="#ff4154"
              emissiveIntensity={0.45}
            />
          </mesh>
        ))}

        {/* Inner ring tilted the other way */}
        <mesh rotation={[0, Math.PI / 2.4, 0]}>
          <torusGeometry args={[1.1, 0.05, 16, 100]} />
          <meshStandardMaterial
            color="#ff4154"
            emissive="#ff4154"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Core sphere: the "cached data" */}
        <mesh>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshStandardMaterial
            color="#ffb02e"
            emissive="#ffb02e"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Orbiting dots: queries in flight */}
        {[
          [1.6, 0, 0],
          [-1.6, 0, 0],
          [0, 1.1, 0],
        ].map((pos, i) => (
          <mesh key={`dot-${i}`} position={pos}>
            <sphereGeometry args={[0.16, 32, 32]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

export default ReactQueryLogo;
