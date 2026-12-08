"use client";

import {useState} from "react";
import * as client from "./client";

export default function Todos() {
    const [todos, setTodos] = useState<any[]>([]);
    const [title, setTitle] = useState("Learn Mongoose");
    const [summary, setSummary] = useState("");
    const [selectedTodo, setSelectedTodo] = useState<any>(null);
    const fetchAllTodos = async () => {
        const data = await client.fetchAllTodos();
        setTodos(data);
        setSummary(`Retrieved ${data.length} todos`)
    };
    const fetchCompletedTodos = async () => {
        const data = await client.fetchCompletedTodos();
        setTodos(data);
        setSummary(`Completed: ${data.length}`);
    };
    const createTodo = async () => {
        const newTodo = await client.createTodo(title);
        setTodos([...todos, newTodo]);
    };
    const toggleCompleteTodo = async (todo: any) => {
        const updated = await client.updateTodo(todo._id, { completed: !todo.completed });
        setTodos(todos.map((t) => (t._id === updated._id ? updated : t)));
    };
    const fetchTodoById = async (id: string) => {
        setSelectedTodo(await client.fetchTodoById(id));
    };
    const deleteTodo = async (id: string) => {
        await client.deleteTodo(id);
        setTodos(todos.filter((t) => t._id !== id));
        if (selectedTodo?._id === id) setSelectedTodo(null);
    };
    return (
        <div id="wd-lab6-todos">
            <h3>Lab 6 TODOS (Mongoose CRUD)</h3>
            <div className="mb-2 flex flex-wrap gap-2">
                <button
                    type="button"
                    id="wd-lab6-fetch-todos"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    onClick={fetchAllTodos}>
                        Find all
                </button>
                <button
                    type="button"
                    id="wd-lab6-fetch-completed"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    onClick={fetchCompletedTodos}>
                        Find completed
                </button>
                <button
                    type="button"
                    id="wd-lab6-create-todo"
                    className="rounded bg-green-600 px-3 py-1.5 text-sm text-white"
                    onClick={createTodo}>
                        Create
                </button>
            </div>
            <input
                id="wd-lab6-todo-title"
                className="mb-2 rounded border border-neutral-300 px-2 py-1"
                value={title}
                onChange={(e) => setTitle(e.target.value)}>
            </input>
            {summary && <p id="wd-lab6-todos-summary">{summary}</p>}
            <ul id="wd-lab6-todos-list" className="flex list-non flex-col gap-1 p-0">
                {todos.map((todo) => (
                    <li 
                        key={todo._id}
                        className="flex items-center gap-2 rounded border border-neutral-300 px-3 py-2">
                        <input 
                            type="checkbox" 
                            checked={!!todo.completed} 
                            onChange={() => toggleCompleteTodo(todo)} 
                        /> 
                        <span 
                            className={todo.completed ? "line-through text-neutral-500" : ""}>
                                {todo.title}
                        </span>
                        <button
                            type="button"
                            className="rounded bg-neutral-200 px-2 py-0.5 text-xs"
                            onClick={() => fetchTodoById(todo._id)}>
                            By ID
                        </button>
                        <button
                            type="button"
                            className="rounded bg-red-600 px-2 py-0.5 text-xs text-white"
                            onClick={() => deleteTodo(todo._id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
            {selectedTodo && (
                <pre id="wd-lab6-todo-by-id">{JSON.stringify(selectedTodo, null, 2)}</pre>
            )}
        </div>
    );
};