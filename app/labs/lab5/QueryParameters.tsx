"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");
    const btn = "inline-block rounded bg-blue-60 px-3 py 1 text-white";
    const input = "rounded border border-gray-400 px-2 py-1";
    return (
        <div id="wd-query-parameters" className="space-y-2">
            <h3>Query Parameters</h3>
            <input id="wd-query-parameter-a" type="number" className={input}
                value={a} onChange={(e) => setA(e.target.value)} />
            <input id="wd-query-parameter-b" type="number" className={input}
                value={b} onChange={(e) => setB(e.target.value)} />
            <div className="flex flex-col items-start gap-2">
                <a id="wd-query-parameter-add" className={btn}
                href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
                Add {a} + {b}</a>
                <a id="wd-query-parameter-subtract" className={btn}
                href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
                Subtract {a} - {b}</a>
                <a id="wd-query-parameter-multiply" className={btn}
                href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
                Multiply {a} × {b}</a>
                <a id="wd-query-parameter-divide" className={btn}
                href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
                Divide {a} ÷ {b}</a>
            </div>
        </div>
    );
}