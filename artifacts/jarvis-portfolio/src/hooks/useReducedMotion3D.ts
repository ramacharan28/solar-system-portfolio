import { useEffect, useState } from 'react';

export function useReducedMotion3D() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(max-width: 768px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 768px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mobile.matches || motion.matches);
    mobile.addEventListener('change', update);
    motion.addEventListener('change', update);
    return () => {
      mobile.removeEventListener('change', update);
      motion.removeEventListener('change', update);
    };
  }, []);

  return reduced;
}
