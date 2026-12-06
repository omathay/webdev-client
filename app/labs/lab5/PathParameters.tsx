"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const btn = "inline-block rounded bg-blue-600 px-3 py-1 text-white";
  const input = "rounded border border-gray-400 px-2 py-1";
  return (
    <div id="wd-path-parameters" className="space-y-2">
      <h3>Path Parameters</h3>
      <input id="wd-path-parameter-a" type="number" className={input}
        value={a} onChange={(e) => setA(e.target.value)} />
      <input id="wd-path-parameter-b" type="number" className={input}
        value={b} onChange={(e) => setB(e.target.value)} />
      <div className="flex flex-row flex-wrap items-center gap-2">
        <a id="wd-path-parameter-add" className={btn}
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>Add {a} + {b}</a>
        <a id="wd-path-parameter-subtract" className={btn}
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>Subtract {a} - {b}</a>
        <a id="wd-path-parameter-multiply" className={btn}
          href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>Multiply {a} × {b}</a>
        <a id="wd-path-parameter-divide" className={btn}
          href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>Divide {a} ÷ {b}</a>
      </div>
    </div>
  );
}