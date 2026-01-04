import { useEffect, useState } from "react";
import { fetchTodos } from "../api/todos.api";
import type { Todo } from "../types/Todo";
import TaskCard from "../components/TaskCard";
import { useFilter } from "../context/FilterContext";
import { Link } from "react-router-dom";

export default function Tasks() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(true);
    const { filter, setFilter } = useFilter();

    useEffect(() => {
        fetchTodos()
            .then(setTodos)
            .finally(() => setLoading(false));
    }, []);

    const filteredTodos = todos.filter(todo => {
        if (filter === "completed") return todo.completed;
        if (filter === "pending") return !todo.completed;
        return true;
    });

    if (loading) return <p>Loading...</p>;

    return (
        <div className="space-y-6">
            {/* Header: filters + add button */}
            <div className="flex justify-between items-center">
                <div className="flex gap-2">
                    {["all", "completed", "pending"].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f as any)}
                            className={`px-4 py-1 rounded border ${
                                filter === f
                                    ? "bg-blue-500 text-white"
                                    : "bg-white hover:bg-gray-100"
                            }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <Link
                    to="/add"
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                    + Add Task
                </Link>
            </div>

            {/* Tasks list */}
            <div className="grid gap-3">
                {filteredTodos.map(todo => (
                    <TaskCard key={todo.id} todo={todo} />
                ))}
            </div>
        </div>
    );
}
