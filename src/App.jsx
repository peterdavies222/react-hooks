import Reducer from "./hook-components/Reducer";
import Ref from "./hook-components/Ref";
import State from "./hook-components/State";
import Effect from "./hook-components/Effect";

export default function App() {
  return (
    <>
      <h1>React Hooks</h1>
      <Reducer />
      <hr />
      <Ref />
      <hr />
      <State />
      <hr />
      <Effect />
    </>
  );
}
