import { useRef, useEffect, useState } from "react";

export default function Ref() {
  // use useRef to keep track of value that doesn't
  // need to cause a re-render when it changes
  function ExampleOne() {
    const key = useRef(0);
    const items = ["1", "2", "3", "4", "5"];

    const elements = items.map((item) => {
      return <li key={key.current++}>{item}</li>;
    });
    return (
      <div className="example-1">
        <ul>{elements}</ul>
      </div>
    );
  }

  // use useRef to target a DOM element
  function ExampleTwo() {
    const inputRef = useRef(null);
    return (
      <div className="example-2">
        <input type="text" ref={inputRef} />
        <button
          onClick={() => {
            inputRef.current.focus();
          }}
        >
          Focus on input
        </button>
      </div>
    );
  }

  // use useRef to abort fetch requests and display
  // response from most recent request
  function ExampleThree() {
    const abortControllerRef = useRef(null);

    const fetchPost = async () => {
      abortControllerRef.current?.abort("Newer request made");
      abortControllerRef.current = new AbortController();
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1",
          { signal: abortControllerRef.current?.signal },
        );
        const data = await response.json();
        console.log("useRef: ", data);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    };
    return (
      <div className="example-3">
        <button onClick={fetchPost}>Fetch post</button>
      </div>
    );
  }

  // use useRef to store a previous state value
  function ExampleFour() {
    const [count, setCount] = useState(0);
    const prevCount = useRef(null);
    useEffect(() => {
      prevCount.current = count;
    }, [count]);

    return (
      <div>
        <button onClick={() => setCount((prev) => prev + 1)}>
          Increase count
        </button>
        <p>Current count: {count}</p>
        <p>
          Previous count:{" "}
          {prevCount.current != null ? prevCount.current : "undefined"}
        </p>
      </div>
    );
  }

  return (
    <section className="ref">
      <h2>useRef</h2>
      <ExampleOne />
      <ExampleTwo />
      <ExampleThree />
      <ExampleFour />
    </section>
  );
}
