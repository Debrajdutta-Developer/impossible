import { motion } from 'framer-motion';

export default function Preloader({ returned }: { returned: boolean }) {
  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ delay: returned ? 1.35 : 2.4, duration: 0.9 }}
    >
      <p className="eyebrow">{returned ? 'MEMORY DETECTED' : 'INITIALIZING EXPERIENCE'}</p>
      <h1>THE IMPOSSIBLE WEBSITE</h1>
      <p>BUILDING THE EXPERIENCE...</p>
      <div className="loadStages">
        {['ARCHITECTURE', 'ATMOSPHERE', 'LIGHT', 'OBJECTS', 'MEMORY'].map((stage, index) => (
          <span key={stage} style={{ animationDelay: `${index * 0.28}s` }}>
            {stage}
          </span>
        ))}
      </div>
      <div className="loadLine" />
    </motion.div>
  );
}
