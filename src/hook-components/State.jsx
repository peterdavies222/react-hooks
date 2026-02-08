import { useState } from "react";

export default function State() {
  // tracking a value which requires component re-render upon change
  function ExampleOne() {
    const [value, setValue] = useState(0);
    return (
      <div>
        <button onClick={() => setValue((prev) => prev - 1)}>Decrease</button>
        <p>{value}</p>
        <button onClick={() => setValue((prev) => prev + 1)}>Increase</button>
      </div>
    );
  }

  // tracking an input value
  function ExampleTwo() {
    const [inputValue, setInputValue] = useState("");
    return (
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <p>{inputValue}</p>
      </div>
    );
  }

  return (
    <section className="state">
      <h2>useState</h2>
      <ExampleOne />
      <ExampleTwo />
    </section>
  );
}
