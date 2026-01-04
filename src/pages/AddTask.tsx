import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
    const [title, setTitle] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!title.trim()) return;

        // JSONPlaceholder does not persist data, so :

        console.log("New task title:", title);

        navigate("/tasks");
    }

    return (
        <div className="bg-white p-6 rounded shadow max-w-md space-y-4">
            <h2 className="text-xl font-semibold">Add New Task</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    placeholder="Task title"
                />

                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >
                        Add
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/tasks")}
                        className="border px-4 py-2 rounded"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
