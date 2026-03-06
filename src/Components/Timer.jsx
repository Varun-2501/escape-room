import { useEffect } from "react";

function Timer({ time, setTime, onEnd }) {

  useEffect(() => {

    if (time <= 0) {
      onEnd();
      return;
    }

    const interval = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [time, setTime, onEnd]);

  return (
    <h3>⏳ Time Left: {time}s</h3>
  );
}

export default Timer;