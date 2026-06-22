import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/gameStore';

export function useTimer() {
  const status = useGameStore(s => s.status);
  const startTime = useGameStore(s => s.startTime);
  const setElapsedTime = useGameStore(s => s.setElapsedTime);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (status === 'playing' && startTime) {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setElapsedTime(elapsed);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status, startTime, setElapsedTime]);
}
