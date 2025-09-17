import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useCallback } from "react";
import IncrementButton from "./IncrementButton";

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState(""); // Additional state to test unnecessary re-renders

  // useCallback memoizes the function
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6">
      <div className="bg-white shadow p-6 rounded w-full max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold">Count: {count}</h1>

        <IncrementButton onIncrement={handleIncrement} />

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Try typing here..."
          className="w-full border border-gray-300 px-4 py-2 rounded"
        />
      </div>
    </div>
  );
}

