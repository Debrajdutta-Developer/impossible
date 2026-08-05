import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Dust, Label, materials } from '../../components/Experience/primitives';

export default function MachineScene() {
  const rig = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    if (!rig.current) return;
    rig.current.rotation.y += delta * 0.16;
    rig.current.children.forEach((child, index) => {
      child.rotation.x += delta * (index % 2 ? -0.18 : 0.22);
    });
  });
  return (
    <group>
      <Dust count={900} color="#d8c7ff" radius={28} />
      <group ref={rig}>
        {[0.95, 1.35, 1.75, 2.15].map((radius, index) => (
          <mesh key={radius} rotation={[Math.PI / 2, index * 0.5, 0]} material={index % 2 ? materials.gold : materials.glass}>
            <torusGeometry args={[radius, 0.025, 16, 144]} />
          </mesh>
        ))}
        {Array.from({ length: 120 }).map((_, index) => (
          <mesh key={index} position={[Math.cos(index * 0.6) * 2.45, Math.sin(index * 1.1) * 0.9, Math.sin(index * 0.6) * 2.45]} rotation={[index, index * 0.2, 0]} material={index % 9 ? materials.blackMetal : materials.gold}>
            <boxGeometry args={[0.04, 0.2 + (index % 4) * 0.04, 0.04]} />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 0, 0]} color="#6f35ff" intensity={2.2} distance={5} />
      <Label position={[0, -2.05, 0]} size={0.13}>03%  48%  99%  100%  —  NO IDEA.</Label>
    </group>
  );
}
