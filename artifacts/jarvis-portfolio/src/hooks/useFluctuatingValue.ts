import { useState, useEffect } from 'react';

export function useFluctuatingValue(baseValue: number, variance: number, intervalMs: number = 2000) {
  const [value, setValue] = useState(baseValue);

  useEffect(() => {
    const timer = setInterval(() => {
      const change = (Math.random() * variance * 2) - variance;
      setValue((prev) => {
        let next = prev + change;
        // Keep within reasonable bounds around base
        if (next > baseValue + variance) next = baseValue + variance;
        if (next < baseValue - variance) next = baseValue - variance;
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [baseValue, variance, intervalMs]);

  return value;
}
