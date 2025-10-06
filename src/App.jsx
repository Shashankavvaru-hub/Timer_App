import { useEffect, useRef, useState } from "react";
import "./App.css";
function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);
  const handleClick = () => {
    setIsRunning(!isRunning);
  };
  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
    setIsRunning(false);
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="text-white p-8 rounded-lg border border-white">
        <p className="mb-4 border-4 rounded-lg px-3">Timer : {time}</p>
        <button
          className="m-1 px-4 rounded-lg border-4 border-amber-300 focus:ring-0 w-24"
          onClick={handleClick}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={handleReset}
          className="m-1 rounded-lg px-4 border-4 border-amber-300 focus:ring-0 w-24"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
