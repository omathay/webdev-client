"use client";
import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function WorkingWithRemoteArrays() {
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1", title: "Task 1", description: "", completed: false,
  });
  return (
    <div id="wd-working-with-arrays">
      <h3>Working with Remote Arrays</h3>
      <h4>Retrieving Arrays</h4>
      <a id="wd-retrieve-todos"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={API}>
        Get Todos
      </a>
      <h4>Retrieving an item from an array by ID</h4>
      <a id="wd-retrieve-todo-by-id" 
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" 
        href={`${API}/${todo.id}`}>
        Get Todo by ID
      </a>
      <input id="wd-todo-id" 
        className="rounded border border-gray-400 px-2 py-1" 
        value={todo.id}
        onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
      <h4>Filtering array items</h4>
      <a id="wd-retrieve-completed-todos"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${API}?completed=true`}>
        Get Completed Todos
      </a>
      <h4>Creating new items</h4>
      <a id="wd-create-todo"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${API}/create`}>
        Create Todo
      </a>
      <h4>Removing from an array</h4>
      <a id="wd-remove-todo"
        className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
      </a>
      <h4>Updating an item</h4>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <a id="wd-update-todo-title"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${API}/${todo.id}/title/${todo.title}`}>
          Update Todo
        </a>
        <input id="wd-update-todo-id"
          className="rounded border border-gray-400 px-2 py-1"
          value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
        <input id="wd-todo-title"
          className="rounded border border-gray-400 px-2 py-1"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })} />
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <a id="wd-update-todo-completed"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${API}/${todo.id}/completed/${todo.completed}`}>
          Complete Todo ID = {todo.id}
        </a>
        <input id="wd-todo-completed" type="checkbox"
          checked={todo.completed}
          onChange={(e) => setTodo({ ...todo, completed: e.target.checked })} />
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <a id="wd-update-todo-description"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${API}/${todo.id}/description/${todo.description}`}>
          Describe Todo ID = {todo.id}
        </a>
        <input id="wd-todo-description"
          className="rounded border border-gray-400 px-2 py-1"
          value={todo.description}
          onChange={(e) => setTodo({ ...todo, description: e.target.value })} />
      </div>
    </div>
  );
}