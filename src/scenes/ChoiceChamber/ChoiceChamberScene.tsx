import { useState } from 'react';
import { Dust, Label, materials } from '../../components/Experience/primitives';
import { tone } from '../../systems/audio';

const doors = ['A — NOTHING', 'B — ONE THING', 'C — EVERYTHING'];

export default function ChoiceChamberScene() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <group>
      <Dust count={260} color="#c7a45a" radius={18} />
      <mesh position={[0, -1.55, -1.5]} rotation={[-Math.PI / 2, 0, 0]} material={materials.stone} receiveShadow><planeGeometry args={[8, 5]} /></mesh>
      {doors.map((title, index) => (
        <group
          key={title}
          position={[(index - 1) * 2.15, hovered === index ? 0.08 : 0, 0]}
          onPointerOver={() => { setHovered(index); tone('hover'); document.body.classList.add('is-interactive'); }}
          onPointerOut={() => { setHovered(null); document.body.classList.remove('is-interactive'); }}
          onClick={() => tone(index === 2 ? 'rumble' : 'door')}
        >
          <mesh material={index === 2 ? materials.darkGold : materials.blackMetal} castShadow><boxGeometry args={[1.25, 2.45, 0.18]} /></mesh>
          <mesh position={[0, 0, 0.11]} material={materials.glass}><boxGeometry args={[1.05, 2.12, 0.035]} /></mesh>
          <mesh position={[0, 1.28, 0.13]} material={materials.gold}><boxGeometry args={[1.35, 0.035, 0.05]} /></mesh>
          <Label position={[0, -1.46, 0.18]} size={0.09}>{title}</Label>
        </group>
      ))}
    </group>
  );
}
