import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState("");

useEffect(() => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  calculate();
}, [num1, num2, operation]);


  const calculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (operation === "+") setResult(n1 + n2);
    if (operation === "-") setResult(n1 - n2);
    if (operation === "*") setResult(n1 * n2);
    if (operation === "/") setResult(n2 !== 0 ? n1 / n2 : "∞");
  };

  return (
    <div className="container">
      <h1>Mini Calculator</h1>

      <div className="card">
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />

        <div className="buttons">
          <button onClick={() => setOperation("+")}>+</button>
          <button onClick={() => setOperation("-")}>−</button>
          <button onClick={() => setOperation("*")}>×</button>
          <button onClick={() => setOperation("/")}>÷</button>
        </div>

        <h2 className="result">
          Result: <span>{result !== null ? result : "---"}</span>
        </h2>
      </div>
    </div>
  );
}

export default App;

