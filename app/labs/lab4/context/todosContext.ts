"use client";
import { createContext, createElement, useContext, useState, type ReactNode } from "react";

export type Todo = {id: string; title: string};

export type TodosContextValue = {
    todos: Todo[];
    addTodo: (title: string) => void;
    updateTodo: (id: string, title: string) => void;
    deleteTodo: (id: string) => void;
}

export const initialTodos: Todo[] = [
    {id: "T001", title: "Do Web Development HW"},
    {id: "T002", title: "Do My Laundry"},
    {id: "T003", title: "Call Mom"}
];

const TodosContext = createContext<TodosContextValue | null>(null);

export function TodosProvider({ children }: {children: ReactNode}) {
    const [todos, setTodos] = useState<Todo[]>(initialTodos);

    const addTodo = (title: string) => {
        const id= `T${String(todos.length + 1).padStart(3, "0")}`;
        setTodos([...todos, {id, title }])
    }

    const updateTodo = (id: string, title: string) => 
        setTodos(todos.map((t) => (t.id === id ? {...t, title} : t)));

    const deleteTodo = (id: string) =>
        setTodos(todos.filter((t) => t.id !== id));

    return createElement(
        TodosContext.Provider,
        { value: {todos, addTodo, updateTodo, deleteTodo } },
        children,
    );
}

export function useTodosContext() {
    const value = useContext(TodosContext);
    if (!value) throw new Error("useTodosContext must be used inside TodosProvider");
    return value;
}