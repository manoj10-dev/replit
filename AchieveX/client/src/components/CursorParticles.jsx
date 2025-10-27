import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CursorParticles() {
  const [particles, setParticles] = useState([]);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    let particleId = 0;

    const handleMouseMove = (e) => {
      if (Math.random() > 0.7) {
        const particle = {
          id: particleId++,
          x: e.clientX,
          y: e.clientY,
        };

        setParticles((prev) => [...prev.slice(-10), particle]);

        setTimeout(() => {
          setParticles((prev) => prev.filter((p) => p.id !== particle.id));
        }, 1000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enabled]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0.6, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              left: particle.x,
              top: particle.y,
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              boxShadow: '0 0 10px rgba(102, 126, 234, 0.5)',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
