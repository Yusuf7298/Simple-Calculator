import { useState } from "react";
import style from "./Calculators.module.css";

export default function Calculators() {
  const [input, setInput] = useState("");
  const components = [
    "C", "(", ")", "/", 
    "1", "2", "3", "*", 
    "4", "5", "6", "-", 
    "7", "8", "9", "+", 
    "0", ".", "%", "="
  ];

  function handleClick(value) {
    if (value === "C") {
      setInput("");} 
    else if (value === "=") {
      try {
        const results = Function("return " + input)();
        setInput(String(results));
      } 
      catch (error) {
        setInput("Error");
      }
    } 
    else {
      setInput((prev) => prev + value);
    }
  }

  return (
    <div className={style.calculator}>
      <h1>Simple Calculator</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className={style.calculatorInput}
      />
      <div className={style.calculatorGrid}>
        {components.map((component, index) => (
          <button
            key={index}
            onClick={() => handleClick(component)}
            className={style.calculatorButton}
          >
            {component}
          </button>
        ))}
      </div>
    </div>
  );
}
