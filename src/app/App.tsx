import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import World from '../components/Experience/World';
import { Overlay } from '../components/UI/Overlay';
import Cursor from '../components/Cursor/Cursor';
import Preloader from '../components/Loading/Preloader';
import { getQuality, hasWebGL } from '../systems/quality';
import { completeScene, loadMemory } from '../systems/memory';
import { nextScene, SceneId, scenes } from './routes';
import { tone } from '../systems/audio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const memory = useMemo(loadMemory, []);
  const quality = useMemo(getQuality, []);
  const [scene, setScene] = useState<SceneId>(memory.returned ? 'unknown' : 'black');
  const [choiceResult, setChoiceResult] = useState<string>('');

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: !quality.reducedMotion });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [quality.reducedMotion]);

  const step = Math.max(0, scenes.indexOf(scene));
  const jump = (target: SceneId) => {
    tone('door');
    completeScene(target);
    setScene(target);
  };

  if (!hasWebGL()) {
    return (
      <main className="fallback">
        <p className="eyebrow">WEBGL UNAVAILABLE</p>
        <h1>
          THIS EXPERIENCE NEEDS A LITTLE MORE
          <br />
          HARDWARE THAN THIS DEVICE CAN OFFER.
        </h1>
        <p>Try another browser or device. The clues remain: BTS, S23, and one unknown detail.</p>
      </main>
    );
  }

  return (
    <>
      <Preloader returned={memory.returned} />
      <World scene={scene} quality={quality} lastClue={memory.lastClue} choiceResult={choiceResult} />
      <Overlay
        scene={scene}
        step={step}
        returned={memory.returned}
        choiceResult={choiceResult}
        onEnter={() => jump('elevator')}
        onChoice={(result) => setChoiceResult(result)}
        onJump={(target) => jump(target ?? nextScene(scene))}
      />
      <Cursor />
      {memory.returned && (
        <div className="returning" aria-live="polite">
          <span>WELCOME BACK.</span>
          <span>CLUE #03 REMEMBERED.</span>
        </div>
      )}
    </>
  );
}
