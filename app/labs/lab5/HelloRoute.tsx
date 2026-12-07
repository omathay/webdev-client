"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function HelloRoute() {
  const [hello, setHello] = useState<{ message?: string }>({});
  useEffect(() => {
    client.fetchHello().then(setHello);
  }, []);
  return (
    <div id="wd-hello-route">
      <h3>HelloRoute</h3>
      <p>GET /api/lab5/hello (Next.js Route Handler)</p>
      <pre id="wd-hello-route-json">{JSON.stringify(hello, null, 2)}</pre>
    </div>
  );
}