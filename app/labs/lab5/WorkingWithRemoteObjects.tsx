"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1, title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10", completed: false, score: 0,
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const [module, setModule] = useState({
    id: "M101", name: "Intro to Web Development",
    description: "Learn HTML, CSS, JavaScript and React",
    course: "CS4550",
  });
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  const btn = "rounded bg-blue-600 px-3 py-1.5 text-sm text-white";
  const input = "rounded border border-gray-400 px-2 py-1";
  return (
    <div id="wd-working-with-objects">
      <h3>Working with Remote Objects</h3>
      <h4>Retrieving Objects</h4>
      <a id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment`}>
        Get Assignment
      </a>
      <h4>Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment/title`}
       >
        Get Title
      </a>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <input id="wd-assignment-title" className={input}
          value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
        <a id="wd-update-assignment-title" className={btn}
          href={`${ASSIGNMENT_API_URL}/title/${encodeURIComponent(assignment.title)}`}>
          Update Title</a>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <input id="wd-assignment-score" type="number" className={input}
          value={assignment.score}
          onChange={(e) => setAssignment({ ...assignment, score: Number(e.target.value) })} />
        <a id="wd-update-assignment-score" className={btn}
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
          Update Score</a>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <label>
          <input id="wd-assignment-completed" type="checkbox"
            checked={assignment.completed}
            onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
          {" "}Completed
        </label>
        <a id="wd-update-assignment-completed" className={btn}
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>
          Update Completed</a>
      </div>
      <h4>Module on my own</h4>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <a id="wd-retrieve-module" 
          className={btn}
          href={MODULE_API_URL}>
          Get Module
        </a>
        <a id="wd-retrieve-module-name" 
          className={btn}
          href={`${MODULE_API_URL}/name`}>
          Get Module Name
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <input id="wd-module-name" 
          className={input}
          value={module.name}
          onChange={(e) => setModule({ ...module, name: e.target.value })} />
        <a id="wd-update-module-name" className={btn}
          href={`${MODULE_API_URL}/name/${encodeURIComponent(module.name)}`}>
          Update Module Name</a>
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <input id="wd-module-description" 
          className={input}
          value={module.description}
          onChange={(e) => setModule({ ...module, description: e.target.value })} />
        <a id="wd-update-module-description" 
          className={btn}
          href={`${MODULE_API_URL}/description/${encodeURIComponent(module.description)}`}>
          Update Module Description</a>
      </div>
    </div>
  );
}