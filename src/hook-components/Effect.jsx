import { useEffect, useState } from "react";

export default function Effect() {
  // run a function on mount
  function ExampleOne() {
    useEffect(() => {
      console.log("Effect running");

      const fetchPost = async () => {
        try {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
          );
          const data = await response.json();
          console.log("useEffect: ", data);
        } catch (error) {
          console.log(`Error: ${error}`);
        }
      };
      fetchPost();
    }, []);
  }

  function ExampleTwo() {
    const [count, setCount] = useState(0);
    useEffect(() => {
      console.log(`count: ${count}`);
    }, [count]);

    return (
      <button onClick={() => setCount((prev) => prev + 1)}>
        Increase count ({count})
      </button>
    );
  }

  return (
    <section className="effect">
      <h2>useEffect</h2>
      <ExampleOne />
      <ExampleTwo />
    </section>
  );
}
