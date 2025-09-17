import React from "react";

// Memoized Button component
const IncrementButton = React.memo(({ onIncrement }) => {
  console.log("🔁 IncrementButton rendered");
  return (
    <button
      onClick={onIncrement}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
    >
      Increment
    </button>
  );
});

export default IncrementButton;
