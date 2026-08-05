import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Dust, Label, materials } from '../../components/Experience/primitives';

export default function CosmosScene({ quality = 1000 }: { quality?: number }) {
  const constellation = useRef<THREE.Group>(null);
  const points = Array.from({ length: 7 }, (_, i) => new THREE.Vector3(Math.cos((i / 7) * Math.PI * 2) * 1.75, Math.sin((i / 7) * Math.PI * 2) * 1.05, Math.sin(i) * 0.2));
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (constellation.current) {
      constellation.current.scale.setScalar(THREE.MathUtils.lerp(0.3, 1, THREE.MathUtils.smoothstep(Math.sin(t * 0.35) * 0.5 + 0.5, 0, 1)));
      constellation.current.rotation.z = Math.sin(t * 0.08) * 0.08;
    }
  });
  return (
    <group>
      <Dust count={quality} color="#b79cff" radius={44} />
      <Dust count={Math.floor(quality * 0.35)} color="#fff8e7" radius={22} />
      {[-3.2, 2.8, 0.6].map((x, i) => (
        <mesh key={x} position={[x, i - 0.6, -7 - i]} scale={[4.6 - i, 1.6, 0.8]} material={materials.violet}>
          <sphereGeometry args={[1, 48, 24]} />
        </mesh>
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[Math.cos(i) * 3.8, Math.sin(i * 1.7) * 1.8, -2 - (i % 5)]} rotation={[i, i * 0.3, 0]} material={i % 3 ? materials.stone : materials.darkGold}>
          <boxGeometry args={[0.55, 0.05, 0.16]} />
        </mesh>
      ))}
      <group ref={constellation}>
        <Line points={[...points, points[0]]} color="#c7a45a" lineWidth={1.2} transparent opacity={0.75} />
        {points.map((point, i) => (
          <mesh key={i} position={point} material={materials.gold}>
            <sphereGeometry args={[0.065, 24, 16]} />
          </mesh>
        ))}
      </group>
      <Label position={[0, -1.75, 0]} size={0.105}>BTS</Label>
    </group>
  );
}
