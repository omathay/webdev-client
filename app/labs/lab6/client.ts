import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const TODOS_API = `${HTTP_SERVER}/lab6/todos`;
export const fetchConnectionStatus = async () => {
    const response = await axios.get(`${HTTP_SERVER}/lab6/status`);
    return response.data;
};
export const fetchAllTodos = async () => {
    const response = await axios.get(TODOS_API);
    return response.data;
}
export const fetchCompletedTodos = async () => {
    const response = await axios.get(TODOS_API, { params: { completed: true} });
    return response.data;
}
export const createTodo = async (title: string) => {
    const response = await axios.post(TODOS_API, {title, completed: false});
    return response.data;
};
export const updateTodo = async (id: string, updates: { completed?: boolean; title?: string }) => {
    const response = await axios.put(`${TODOS_API}/${id}`, updates);
    return response.data;
};
export const fetchTodoById = async (id: string) => {
    const response = await axios.get(`${TODOS_API}/${id}`);
    return response.data;
};
export const deleteTodo = async (id: string) => {
    const response = await axios.delete(`${TODOS_API}/${id}`);
    return response.data;
};
//several helpers have been pulled from the users section in /kambaz