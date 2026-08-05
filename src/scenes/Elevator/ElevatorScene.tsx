import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Dust, Label, materials, PanelGrid } from '../../components/Experience/primitives';

export default function ElevatorScene() {
  const doors = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (doors.current) {
      const open = THREE.MathUtils.smoothstep((Math.sin(t * 0.38) + 1) / 2, 0.25, 0.85) * 0.55;
      doors.current.children[0].position.x = -0.62 - open;
      doors.current.children[1].position.x = 0.62 + open;
    }
    if (light.current) light.current.intensity = 1.2 + Math.sin(t * 15) * 0.08;
  });

  return (
    <group>
      <Dust count={180} color="#d7c6a0" radius={9} />
      <PanelGrid width={5.2} height={3.8} z={-2.05} />
      <mesh position={[0, -1.9, -0.35]} rotation={[-Math.PI / 2, 0, 0]} material={materials.glass} receiveShadow>
        <planeGeometry args={[5.6, 4.4]} />
      </mesh>
      <mesh position={[0, 1.92, -0.3]} material={materials.blackMetal}>
        <boxGeometry args={[5.4, 0.16, 4.4]} />
      </mesh>
      {[-1.8, 0, 1.8].map((x) => (
        <pointLight key={x} ref={x === 0 ? light : undefined} position={[x, 1.72, 0.6]} color="#fff4d8" intensity={1.1} distance={4} />
      ))}
      {[-2.68, 2.68].map((x) => (
        <mesh key={x} position={[x, 0, -0.1]} material={materials.blackMetal} castShadow>
          <boxGeometry args={[0.13, 3.9, 4.1]} />
        </mesh>
      ))}
      <group ref={doors}>
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.62, 0, 0.1]} material={materials.blackMetal} castShadow>
            <boxGeometry args={[1.18, 3.25, 0.1]} />
          </mesh>
        ))}
      </group>
      {[-2.05, 2.05].map((x) => (
        <mesh key={x} position={[x, 0, 0.16]} material={materials.gold}>
          <boxGeometry args={[0.045, 3.35, 0.08]} />
        </mesh>
      ))}
      <group position={[1.75, 0.1, 0.28]}>
        <mesh material={materials.darkGold}><boxGeometry args={[0.42, 1.45, 0.08]} /></mesh>
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <mesh key={n} position={[0, 0.5 - n * 0.18, 0.07]} material={n === 5 ? materials.gold : materials.glass}>
            <cylinderGeometry args={[0.04, 0.04, 0.02, 28]} />
          </mesh>
        ))}
        <Label position={[0, 0.82, 0.08]} size={0.09}>∞</Label>
      </group>
      <Label position={[0, 1.38, 0.24]} size={0.13}>01  02  03  04  05  ∞</Label>
    </group>
  );
}
