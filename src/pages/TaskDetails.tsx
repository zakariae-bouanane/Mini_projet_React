import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchTodoById } from "../api/todos.api";
import type {Todo} from "../types/Todo";


export default function TaskDetails() {
    const { id } = useParams();
    const [todo, setTodo] = useState<Todo | null>(null);

    useEffect(() => {
        if (!id) return;
        fetchTodoById(Number(id)).then(setTodo);
    }, [id]);

    if (!todo) return <p>Loading...</p>;

    return (
        <div className="bg-white p-6 rounded-lg shadow space-y-4 max-w-md">
            <h2 className="text-xl font-semibold">Task #{todo.id}</h2>

            <p>{todo.title}</p>

            <span
                className={`inline-block px-3 py-1 rounded text-sm ${
                    todo.completed
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                }`}
            >
      {todo.completed ? "Completed" : "Pending"}
    </span>

            <Link to="/tasks" className="block text-blue-500 underline">
                ← Back to tasks
            </Link>
        </div>
    );

}
