import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <div className="counter-card">
        <h1>Counter </h1>

        <h2 className="count">{count}</h2>

        <div className="button-group">
          <button className="decrement" onClick={decrement}>
            Decrement
          </button>

          <button className="reset" onClick={reset}>
            Reset
          </button>

          <button className="increment" onClick={increment}>
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;