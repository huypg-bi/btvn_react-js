import { useEffect, useState } from "react"

export default function useCountdown(initialSeconds) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((pre) => pre - 1);
      }, 1000)
    }

    return () => {
      clearInterval(interval);
    }

  }, [isRunning, seconds]);

  const reset = () => {
    setSeconds(initialSeconds);
    setIsRunning(false);
  }

  return {
    seconds,
    isRunning,
    setIsRunning,
    reset,
  }
}
