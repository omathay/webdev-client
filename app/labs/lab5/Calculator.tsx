"use client";
import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+", subtract: "-", multiply: "×", divide: "÷",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op: string) => {
    const params = new URLSearchParams({ a, b, operation: op });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setOutput("");
      setError(data.error);
      return;
    }
    setError("");
    setOutput(`${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`);
  };

  const input = "rounded border border-gray-400 px-2 py-1";
  return (
    <div id="wd-calculator-next-web-api">
      <h3>Calculator (Next.js Web API)</h3>
      
        <div className = "flex items-center gap-2 mb-2">
            <label 
                htmlFor="wd-calc-a">
                A:
            </label>
            <input 
                id="wd-calc-a" 
                type="number" 
                className={input}
                value={a} 
                onChange={(e) => setA(e.target.value)} 
            />
        </div>
        <div className="flex items-center gap-2 mb-2">
            <label 
                htmlFor="wd-calc-b">B:
            </label>
            <input 
                id="wd-calc-b" 
                type="number" 
                className={input}
                value={b} 
                onChange={(e) => setB(e.target.value)}
            />
        </div>
        <div className="flex items-center gap-2 mb-2">
            <label 
                htmlFor="wd-calc-operation">Operation:
            </label>
            <select 
                id="wd-calc-operation" 
                className={input} 
                value={operation}
                onChange={(e) => { setOperation(e.target.value); calculate(e.target.value); }}
                >
                <option value="add">Add</option>
                <option value="subtract">Subtract</option>
                <option value="multiply">Multiply</option>
                <option value="divide">Divide</option>
            </select>
        </div>
        <div className="flex items-center gap-2 mb-2">
            <button 
            type="button" 
            id="wd-calc-submit"
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={() => calculate(operation)}>
          Calculate
        </button>
        <span id="wd-calc-output">{output}</span>
        {error && (
            <p id="wd-calc-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
            {error}
            </p>
        )}
        </div>
    </div>
  );
}