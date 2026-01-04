import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Tasks from "./pages/Tasks";
import TaskDetails from "./pages/TaskDetails";
import { FilterProvider } from "./context/FilterContext";
import AddTask from "./pages/AddTask";


export default function App() {
    return (
        <FilterProvider>
            <BrowserRouter>
                <div className="min-h-screen bg-gray-100">
                    <header className="bg-white shadow">
                        <div className="max-w-4xl mx-auto px-6 py-4">
                            <h1 className="text-xl font-semibold">Task Manager</h1>
                        </div>
                    </header>

                    <main className="max-w-4xl mx-auto px-6 py-6">
                        <Routes>
                            <Route path="/" element={<Navigate to="/tasks" />} />
                            <Route path="/tasks" element={<Tasks />} />
                            <Route path="/tasks/:id" element={<TaskDetails />} />
                            <Route path="/add" element={<AddTask />} />
                        </Routes>
                    </main>
                </div>
            </BrowserRouter>
        </FilterProvider>
    );
}
