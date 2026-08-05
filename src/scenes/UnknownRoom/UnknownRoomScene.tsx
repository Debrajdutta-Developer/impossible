import { Html } from '@react-three/drei';
import { useState } from 'react';
import { Dust, Label, materials } from '../../components/Experience/primitives';
import { ClueEnvironment, interpretClue } from '../../systems/clueInterpreter';
import { saveMemory } from '../../systems/memory';
import { tone } from '../../systems/audio';

export default function UnknownRoomScene({ last }: { last?: string }) {
  const [environment, setEnvironment] = useState<ClueEnvironment | undefined>(last ? interpretClue(last) : undefined);
  const submit = (value: string) => {
    const safeValue = value.slice(0, 180).trim();
    if (!safeValue) return;
    const next = interpretClue(safeValue);
    setEnvironment(next);
    saveMemory({ lastClue: safeValue, generatedEnvironment: next });
    tone('shimmer');
  };

  return (
    <group>
      <fog attach="fog" args={[environment === 'rain' ? '#07101a' : '#020203', 4, 13]} />
      <Dust count={environment ? 760 : 160} color={environment === 'rain' ? '#8fb5d9' : environment === 'cats' ? '#ffd090' : environment === 'drawing' ? '#ffffff' : '#c7a45a'} radius={20} />
      <mesh position={[0, -1.72, -0.8]} rotation={[-Math.PI / 2, 0, 0]} material={materials.stone}><planeGeometry args={[9, 7]} /></mesh>
      <mesh position={[0, -1.08, 0.55]} material={materials.blackMetal}><cylinderGeometry args={[0.32, 0.45, 0.88, 36]} /></mesh>
      <mesh position={[0, -0.52, 0.32]} material={materials.blackMetal}><boxGeometry args={[0.72, 0.18, 0.62]} /></mesh>
      <spotLight position={[0, 2.9, 1.3]} intensity={5} angle={0.28} penumbra={0.9} color="#fff1d2" />
      <mesh position={[0, 0, -2.15]} material={materials.darkGold}><boxGeometry args={[1.38, 2.52, 0.08]} /></mesh>
      <mesh position={[0, 0, -2.08]} material={materials.glass}><boxGeometry args={[1.12, 2.18, 0.04]} /></mesh>
      <Label position={[0, 1.45, -2.0]} size={0.17}>UNKNOWN</Label>
      {environment && <Generated environment={environment} />}
      <HtmlClue onSubmit={submit} disabled={Boolean(environment)} />
    </group>
  );
}

function Generated({ environment }: { environment: ClueEnvironment }) {
  if (environment === 'cats') return <mesh position={[0.8, -0.9, 0.2]} material={materials.gold}><coneGeometry args={[0.28, 0.8, 3]} /></mesh>;
  if (environment === 'drawing') return <group>{[-0.8, 0, 0.8].map((x) => <mesh key={x} position={[x, 0.25, -0.15]} rotation={[0.4, 0.2, x]} material={materials.glass}><planeGeometry args={[0.5, 0.7]} /></mesh>)}</group>;
  if (environment === 'rain') return <mesh position={[0, 0.1, -0.2]} material={materials.glass}><boxGeometry args={[2.8, 1.2, 0.03]} /></mesh>;
  return <mesh position={[0, 0.2, -0.1]} material={materials.gold}><icosahedronGeometry args={[0.38, 1]} /></mesh>;
}

function HtmlClue({ onSubmit, disabled }: { onSubmit: (value: string) => void; disabled: boolean }) {
  const [value, setValue] = useState('');
  return (
    <Html position={[0, -0.18, 0.88]} center transform distanceFactor={3.8}>
      <form
        className={`clueForm ${disabled ? 'isSubmitted' : ''}`}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(value);
        }}
      >
        <label>
          LEAVE ONE CLUE
          <span>Tell me one thing I couldn't possibly know.</span>
        </label>
        <input maxLength={180} disabled={disabled} value={value} onChange={(event) => setValue(event.target.value)} placeholder="I like rain" aria-label="Leave one clue" />
        <button disabled={disabled || value.trim().length === 0}>SUBMIT CLUE</button>
      </form>
    </Html>
  );
}
