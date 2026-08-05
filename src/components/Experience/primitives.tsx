import { Float, MeshTransmissionMaterial, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

export const materials = {
  gold: new THREE.MeshStandardMaterial({ color: '#c7a45a', metalness: 0.92, roughness: 0.22 }),
  darkGold: new THREE.MeshStandardMaterial({ color: '#6f5425', metalness: 0.9, roughness: 0.36 }),
  blackMetal: new THREE.MeshStandardMaterial({ color: '#050506', metalness: 0.78, roughness: 0.27 }),
  stone: new THREE.MeshStandardMaterial({ color: '#101014', metalness: 0.08, roughness: 0.82 }),
  violet: new THREE.MeshStandardMaterial({ color: '#271143', emissive: '#140322', emissiveIntensity: 0.7, roughness: 0.48 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#090a0d', metalness: 0.05, roughness: 0.04, transmission: 0.42, transparent: true, opacity: 0.72, clearcoat: 1 }),
};

export function Dust({ count = 800, color = '#ffffff', radius = 30 }: { count?: number; color?: string; radius?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const depthBias = Math.random() ** 1.7;
      values[index * 3] = (Math.random() - 0.5) * radius;
      values[index * 3 + 1] = (Math.random() - 0.5) * radius * 0.55;
      values[index * 3 + 2] = (Math.random() - 0.5) * radius - depthBias * 8;
    }
    return values;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.01;
      ref.current.position.z = Math.sin(Date.now() * 0.00008) * 0.45;
    }
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.026} transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

export function Label({ children, position = [0, 0, 0], size = 0.2, align = 'center' }: { children: string; position?: [number, number, number]; size?: number; align?: 'center' | 'left' | 'right' }) {
  return (
    <Text position={position} fontSize={size} letterSpacing={0.14} color="#f3efe5" anchorX={align} anchorY="middle" maxWidth={4}>
      {children}
    </Text>
  );
}

export function Portal({ name, x, active, onClick }: { name: string; x: number; active?: boolean; onClick: () => void }) {
  return (
    <Float speed={1} floatIntensity={0.18} rotationIntensity={0.08}>
      <group
        position={[x, 0, 0]}
        onClick={onClick}
        onPointerOver={() => document.body.classList.add('is-interactive')}
        onPointerOut={() => document.body.classList.remove('is-interactive')}
      >
        <mesh scale={active ? 1.08 : 1}>
          <torusGeometry args={[1.08, 0.028, 32, 144]} />
          <meshStandardMaterial color="#c7a45a" emissive="#3a2810" emissiveIntensity={active ? 1.4 : 0.62} metalness={0.75} roughness={0.24} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.96, 96]} />
          <MeshTransmissionMaterial color="#09080c" roughness={0.16} transmission={0.55} thickness={0.5} />
        </mesh>
        <Label position={[0, -1.42, 0.02]} size={0.105}>{name}</Label>
      </group>
    </Float>
  );
}

export function PanelGrid({ width = 5, height = 3, z = -2 }: { width?: number; height?: number; z?: number }) {
  return (
    <group position={[0, 0, z]}>
      {Array.from({ length: 9 }).map((_, index) => (
        <mesh key={index} position={[(index % 3 - 1) * (width / 3), (Math.floor(index / 3) - 1) * (height / 3), 0]} material={materials.stone}>
          <boxGeometry args={[width / 3 - 0.035, height / 3 - 0.035, 0.035]} />
        </mesh>
      ))}
    </group>
  );
}
