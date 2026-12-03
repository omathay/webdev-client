"use client";

import {useState} from "react";
import { useTodosContext } from "./todosContext";

export default function ReactContextTodoList() {
    const { todos, addTodo, updateTodo, deleteTodo } = useTodosContext();
    const [title, setTitle] = useState("");

    return (
        <div id="wd-context-todo-list">
            <h3>Todo List</h3>
            <input 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}
                id="wd-context-todo-input" 
                className="me-2 rounded border border-neutral-300 px-2 py-1"
            />
            <button
                type="button"
                id="wd-context-todo-add"
                className="rounded bg-green-600 px-3 py-1.5 text-small font-medium text-white"
                onClick={() => {
                    if (title.trim() === "") return;
                    addTodo(title);
                    setTitle("");
                }}
                >
                    Add
                </button>
                <ul className="m-0 mt-2 max-w-md list-none p-0">
                    {todos.map((todo) => (
                        <li key={todo.id} className="mb-1 flex items-center gap-2">
                        <input
                            value={todo.title}
                            onChange={(e) => updateTodo(todo.id, e.target.value)}
                            className="flex-1 rounded border border-neutral-300 px-2 py-1"
                        />
                        <button
                            type="button"
                            id={`wd-context-todo-delete-${todo.id}`}
                            onClick={() => deleteTodo(todo.id)}
                            className="rounded bg-red-600 px-2 py-0.5 text-sm font-medium text-white"
                        >
                            Delete
                        </button>
                        </li>
                    ))}
                </ul>
        </div>
    )
}