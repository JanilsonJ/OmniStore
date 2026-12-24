import { useEffect, useState } from 'react';
import { motion } from '../tokens/motion';

/**
 * `true` só quando `active` dura mais que o atraso. Serve para o skeleton não
 * piscar em carregamentos rápidos.
 */
export function useDelayedFlag(
  active: boolean,
  delayMs: number = motion.skeletonDelay,
): boolean {
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timer = setTimeout(() => setElapsed(true), delayMs);
    return () => {
      clearTimeout(timer);
      setElapsed(false);
    };
  }, [active, delayMs]);

  return active && elapsed;
}
