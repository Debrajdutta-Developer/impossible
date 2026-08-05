import { AnimatePresence, motion } from 'framer-motion';
import { SceneId } from '../../app/routes';
import { audioState, setAudio, tone } from '../../systems/audio';

type Props = {
  scene: SceneId;
  step: number;
  returned: boolean;
  choiceResult: string;
  onEnter: () => void;
  onJump: (scene?: SceneId) => void;
  onChoice: (result: string) => void;
};

const copy: Record<SceneId, { eyebrow: string; lines: string[] }> = {
  black: { eyebrow: 'ERROR 0007', lines: ['THIS EXPERIENCE WAS NOT', 'DESIGNED FOR YOU.'] },
  elevator: { eyebrow: 'FLOOR ∞', lines: ['WRONG FLOOR.'] },
  cosmos: { eyebrow: 'CLUE 01', lines: ['Someone really likes this.', 'BTS'] },
  device: { eyebrow: 'ANOMALY #02', lines: ['DEVICE PREFERENCE', 'S23'] },
  choice: { eyebrow: 'CHOICE CHAMBER', lines: ['HOW MUCH SHOULD I KNOW?'] },
  worlds: { eyebrow: 'THREE WORLDS', lines: ['Fine.', 'You decide what I get to know.'] },
  machine: {
    eyebrow: 'ANALYSIS COMPLETE',
    lines: ['RESULT', 'NO IDEA.', "I DON’T KNOW YOU WELL ENOUGH", 'TO FIGURE YOU OUT.', 'YET.'],
  },
  unknown: { eyebrow: 'UNKNOWN ROOM', lines: ['LEAVE ONE CLUE'] },
};

export function Overlay({ scene, step, returned, choiceResult, onEnter, onJump, onChoice }: Props) {
  const isChoice = scene === 'choice';
  return (
    <div className="overlay">
      <div className="progress">{String(step).padStart(2, '0')} / 07</div>
      <button
        className="sound"
        aria-label="Toggle sound"
        onClick={() => {
          setAudio(!audioState());
          tone('click');
        }}
      >
        SOUND ON / OFF
      </button>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${scene}-${choiceResult}`}
          className={`statement statement-${scene}`}
          initial={{ opacity: 0, y: 24, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{returned && scene === 'unknown' ? 'CLUE #03 REMEMBERED' : copy[scene].eyebrow}</p>
          {copy[scene].lines.map((line, index) => (
            <span key={line} className={index === copy[scene].lines.length - 1 && scene === 'cosmos' ? 'tinyReveal' : ''}>
              {line}
            </span>
          ))}
          {choiceResult && scene === 'choice' && <em>{choiceResult}</em>}
        </motion.div>
      </AnimatePresence>

      {scene === 'black' && (
        <button className="enter magnetic" onClick={onEnter}>
          ENTER
        </button>
      )}

      {isChoice && (
        <div className="choiceUi" aria-label="How much should I know?">
          {[
            ['NOTHING', 'Fair enough.'],
            ['ONE THING', 'Reasonable.'],
            ['EVERYTHING', 'ACCESS DENIED. Nice try.'],
          ].map(([label, result]) => (
            <button
              key={label}
              onClick={() => {
                tone(label === 'EVERYTHING' ? 'rumble' : 'door');
                onChoice(result);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {scene !== 'black' && scene !== 'unknown' && (
        <button className="advance magnetic" onClick={() => onJump()}>
          CONTINUE
        </button>
      )}
    </div>
  );
}
