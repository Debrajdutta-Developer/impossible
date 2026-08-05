import { useState } from 'react';
import { Dust, Label, materials, Portal } from '../../components/Experience/primitives';
import { tone } from '../../systems/audio';

const objects = ['moon', 'headphones', 'camera', 'phone', 'flower', 'film', 'sculpture', 'mirror', 'crystal'];

export default function ThreeWorldsScene() {
  const [active, setActive] = useState('YOUR TASTE');
  return (
    <group>
      <Dust count={620} color={active === 'YOUR CHAOS' ? '#ffd08a' : active === 'YOUR WORLD' ? '#8fb5d9' : '#f3efe5'} radius={26} />
      <Portal name="YOUR TASTE" x={-2.25} active={active === 'YOUR TASTE'} onClick={() => { setActive('YOUR TASTE'); tone('shimmer'); }} />
      <Portal name="YOUR CHAOS" x={0} active={active === 'YOUR CHAOS'} onClick={() => { setActive('YOUR CHAOS'); tone('door'); }} />
      <Portal name="YOUR WORLD" x={2.25} active={active === 'YOUR WORLD'} onClick={() => { setActive('YOUR WORLD'); tone('shimmer'); }} />
      {objects.map((name, index) => (
        <mesh key={name} position={[(index % 3 - 1) * 0.58, -1.48 - Math.floor(index / 3) * 0.24, 0.22]} rotation={[index, index * 0.4, 0]} material={index % 2 ? materials.gold : materials.glass}>
          {index % 3 === 0 ? <sphereGeometry args={[0.11, 24, 16]} /> : index % 3 === 1 ? <torusGeometry args={[0.11, 0.018, 16, 40]} /> : <dodecahedronGeometry args={[0.12]} />}
        </mesh>
      ))}
      <Label position={[0, 1.72, 0]} size={0.11}>{`${active}: drag, disturb, or compose the final atmosphere.`}</Label>
    </group>
  );
}
