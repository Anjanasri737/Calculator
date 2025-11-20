import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const buttons = [
  "C", "←", "/", "*",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", "."
];

function App() {
  
  const [input, setInput] = useState("");

  const handleClick = (btn) => {
    if (btn === "C") return setInput("");
    if (btn === "←") return setInput(input.slice(0, -1));
    if (btn === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
      return;
    }
    setInput(input + btn);
  };

  return (
  
    <div className="container mt-5" style={{ maxWidth: 350 }}>
      <h1 className="text-center mb-4">Calculator</h1>
      <input
        type="text"
        className="form-control mb-3 text-end"
        value={input}
        disabled
      />

      <div className="row g-2">
        {buttons.map((btn, index) => (
          <div
            key={index}
            className={btn === "0" ? "col-6" : "col-3"}
          >
            <button
              className={`btn ${
                btn === "=" ? "btn-success" :
                btn === "C" ? "btn-danger" :
                btn === "←" ? "btn-secondary" :
                "/-*+".includes(btn) ? "btn-warning" : "btn-light"
              } w-100`}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
