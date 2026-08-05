import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, ChromaticAberration, EffectComposer, Vignette } from '@react-three/postprocessing';
import { Suspense, useMemo } from 'react';
import * as THREE from 'three';
import { SceneId } from '../../app/routes';
import { QualityProfile } from '../../systems/quality';
import ChoiceChamberScene from '../../scenes/ChoiceChamber/ChoiceChamberScene';
import CosmosScene from '../../scenes/Cosmos/CosmosScene';
import DeviceScene from '../../scenes/Device/DeviceScene';
import ElevatorScene from '../../scenes/Elevator/ElevatorScene';
import MachineScene from '../../scenes/Machine/MachineScene';
import ThreeWorldsScene from '../../scenes/ThreeWorlds/ThreeWorldsScene';
import UnknownRoomScene from '../../scenes/UnknownRoom/UnknownRoomScene';

type Props = { scene: SceneId; quality: QualityProfile; lastClue?: string; choiceResult?: string };

const cameraTargets: Record<SceneId, THREE.Vector3> = {
  black: new THREE.Vector3(0, 0, 6),
  elevator: new THREE.Vector3(0, 0.1, 4.1),
  cosmos: new THREE.Vector3(0, 0, 5.8),
  device: new THREE.Vector3(0, 0.05, 5.0),
  choice: new THREE.Vector3(0, 0.05, 5.25),
  worlds: new THREE.Vector3(0, 0, 5.6),
  machine: new THREE.Vector3(0, 0.1, 5.2),
  unknown: new THREE.Vector3(0, 0.05, 5.1),
};

function Rig({ scene, reduced }: { scene: SceneId; reduced: boolean }) {
  const { camera } = useThree();
  const target = useMemo(() => cameraTargets[scene], [scene]);
  useFrame(({ clock }, delta) => {
    if (reduced) return;
    const breathe = Math.sin(clock.getElapsedTime() * 0.35) * 0.035;
    camera.position.lerp(new THREE.Vector3(target.x + breathe, target.y, target.z), Math.min(1, delta * 0.85));
    camera.lookAt(0, scene === 'unknown' ? -0.2 : 0, 0);
  });
  return null;
}

function ActiveScene({ scene, quality, lastClue }: Props) {
  if (scene === 'black') return <mesh><sphereGeometry args={[0.018, 16, 16]} /><meshBasicMaterial color="#c7a45a" /></mesh>;
  if (scene === 'elevator') return <ElevatorScene />;
  if (scene === 'cosmos') return <CosmosScene quality={quality.particles} />;
  if (scene === 'device') return <DeviceScene />;
  if (scene === 'choice') return <ChoiceChamberScene />;
  if (scene === 'worlds') return <ThreeWorldsScene />;
  if (scene === 'machine') return <MachineScene />;
  return <UnknownRoomScene last={lastClue} />;
}

export default function World(props: Props) {
  const { scene, quality } = props;
  return (
    <Canvas dpr={quality.dpr} shadows={quality.shadows} camera={{ position: [0, 0, 6], fov: quality.mobile ? 56 : 46 }} gl={{ antialias: quality.level !== 'low', powerPreference: 'high-performance' }}>
      <color attach="background" args={[scene === 'cosmos' ? '#030208' : '#020203']} />
      <fog attach="fog" args={[scene === 'cosmos' ? '#07020f' : '#020203', 5, scene === 'unknown' ? 13 : 19]} />
      <ambientLight intensity={0.16} />
      <spotLight position={[0, 4.6, 4.5]} intensity={4.2} angle={0.42} penumbra={0.9} castShadow={quality.shadows} />
      <pointLight position={[-3, 1.4, 2]} color="#5d3c88" intensity={scene === 'cosmos' ? 2 : 0.75} />
      <pointLight position={[3, 1.1, 2]} color="#c7a45a" intensity={1.25} />
      <Suspense fallback={null}><ActiveScene {...props} /></Suspense>
      <Rig scene={scene} reduced={quality.reducedMotion} />
      {quality.post && (
        <EffectComposer>
          <Bloom intensity={0.34} luminanceThreshold={0.46} mipmapBlur />
          <ChromaticAberration offset={[0.00055, 0.00055]} />
          <Vignette offset={0.34} darkness={0.72} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
