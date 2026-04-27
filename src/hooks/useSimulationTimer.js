import { useState, useEffect, useRef } from "react";

/**
 * Hook is responsible for managing the simulation time.
 * @param {number} maxTime - Maximum time in the simulation (time of last patient discharge)
 */

export const useSimulationTimer = (maxTime = 0) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1); // Speeds: 1, 2, 4, 8

  const timerRef = useRef(null);

  useEffect(() => {
    if (isPlaying && currentTime <= maxTime) {
      const intervalDuration = 1000 / speed;

      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= maxTime) {
            setIsPlaying(false);
            return prev;
          }

          return prev + 1;
        });
      }, intervalDuration);
    } else {
      clearInterval(timerRef.current);
      reset();
    }

    return () => clearInterval(timerRef.current);
  }, [isPlaying, maxTime, speed]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const reset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const jumpTo = (time) => {
    if (time >= 0 && time <= maxTime) setCurrentTime(time);
  };

  return {
    currentTime,
    isPlaying,
    speed,
    setSpeed,
    togglePlay,
    reset,
    jumpTo,
  };
};
