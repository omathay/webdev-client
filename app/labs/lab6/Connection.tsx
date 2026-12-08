"use client";
import {useState} from "react";
import * as client from "./client";
export default function Connection() {
    const [status, setStatus] = useState<any>(null);
    const readStatus = async () => {
        const response = await client.fetchConnectionStatus();
        setStatus(response);
    }
    return (
        <div id="wd-lab6-connection">
        <h3>MongoDB Connection</h3>
        <p>
            Students (I, Owen) set 
            <code>DATABASE_CONNECTION_STRING</code>
            on Express. This demo checks the servers database connection status.
        </p>
        <button 
            type="button" 
            id="wd-lab6-status" 
            onClick={readStatus}
            className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            >
            Read connection status
            </button>
            <pre id="wd-status-after-click">
                {status
                ? JSON.stringify(status, null, 2)
                : "Click to read the connection status."}
                </pre>
        </div>
    );
}