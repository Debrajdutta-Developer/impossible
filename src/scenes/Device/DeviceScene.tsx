import { Float } from '@react-three/drei';
import { Dust, Label, materials } from '../../components/Experience/primitives';

export default function DeviceScene() {
  return (
    <group>
      <Dust count={320} color="#d8dde8" radius={18} />
      <Float speed={0.7} floatIntensity={0.16} rotationIntensity={0.12}>
        <group rotation={[0.18, -0.42, 0.08]}>
          <mesh material={materials.blackMetal} castShadow><boxGeometry args={[2.05, 3.72, 0.18]} /></mesh>
          <mesh position={[0, 0, 0.105]} material={materials.glass}><boxGeometry args={[1.92, 3.56, 0.045]} /></mesh>
          {[-0.96, 0.96].map((x) => <mesh key={x} position={[x, 0, 0.16]} material={materials.gold}><boxGeometry args={[0.035, 3.45, 0.08]} /></mesh>)}
          <group position={[0.52, 0.72, 0.22]}>
            <mesh material={materials.blackMetal}><boxGeometry args={[0.62, 1.34, 0.12]} /></mesh>
            {[0.44, 0, -0.44].map((y) => (
              <group key={y} position={[0, y, 0.1]}>
                <mesh material={materials.gold}><cylinderGeometry args={[0.18, 0.18, 0.045, 48]} /></mesh>
                <mesh position={[0, 0, 0.04]} material={materials.glass}><cylinderGeometry args={[0.125, 0.125, 0.05, 48]} /></mesh>
              </group>
            ))}
          </group>
          <group position={[-0.18, -0.72, 0.17]}>
            {Array.from({ length: 54 }).map((_, i) => (
              <mesh key={i} position={[(i % 9 - 4) * 0.13, -Math.floor(i / 9) * 0.13, 0]} material={i % 7 ? materials.stone : materials.gold}>
                <boxGeometry args={[0.07, 0.018, 0.018]} />
              </mesh>
            ))}
          </group>
        </group>
      </Float>
      <Label position={[0, -2.1, 0]} size={0.12}>S23</Label>
    </group>
  );
}
