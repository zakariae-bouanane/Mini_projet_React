import type {Todo} from "../types/Todo";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchTodos(): Promise<Todo[]> {
    const res = await fetch(`${BASE_URL}/todos?_limit=10`);
    if (!res.ok) throw new Error("Failed to fetch todos");
    return res.json();
}

export async function fetchTodoById(id: number): Promise<Todo> {
    const res = await fetch(`${BASE_URL}/todos/${id}`);
    if (!res.ok) throw new Error("Failed to fetch todo");
    return res.json();
}
