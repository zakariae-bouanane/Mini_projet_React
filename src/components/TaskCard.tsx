import type {Todo} from "../types/Todo";
import { Link } from "react-router-dom";

interface TaskCardProps {
    todo: Todo;
}

export default function TaskCard({ todo }: TaskCardProps) {
    return (
        <Link to={`/tasks/${todo.id}`}>
            <div className="
                  bg-white p-4 rounded-lg shadow-sm
                  transition-all duration-200
                  hover:shadow-lg hover:-translate-y-1
                  hover:bg-blue-200
                  cursor-pointer
                ">
                <p className={todo.completed ? "line-through text-gray-400" : ""}>
                    {todo.title}
                </p>
            </div>
        </Link>
    );
}

