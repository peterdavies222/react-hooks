import { useReducer } from "react";

const ACTION_TYPES = {
  INCREMENT: "increment",
  DECREMENT: "decrement",
};

function reducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.INCREMENT:
      return { ...state, count: state.count + 1 };
    case ACTION_TYPES.DECREMENT:
      return { ...state, count: state.count - 1 };
    default:
      console.error("Incompatible action type.");
      return state;
  }
}

export default function Reducer() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <section className="reducer">
      <h2>useReducer</h2>
      <div className="counter">
        <button onClick={() => dispatch({ type: ACTION_TYPES.DECREMENT })}>
          Decrement
        </button>
        <p>{state.count}</p>
        <button onClick={() => dispatch({ type: ACTION_TYPES.INCREMENT })}>
          Increment
        </button>
      </div>
    </section>
  );
}
