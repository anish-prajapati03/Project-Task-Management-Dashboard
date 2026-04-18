import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import TaskModal from "../components/tasks/TaskModal";

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);
    const [open, setOpen] = useState(false);
    const [editTask, setEditTask] = useState(null);

    const perPage = 6;

    // 🔹 Fetch mock tasks via axios
    useEffect(() => {
        const fetchTasks = async () => {
            const res = await axios.get(
                "https://jsonplaceholder.typicode.com/todos?_limit=20"
            );

            const mock = res.data.map((t, i) => ({
                id: t.id,
                title: t.title,
                status: t.completed ? "completed" : "pending",
                assignee: ["Anish", "Rahul", "Priya"][i % 3],
                date: `2026-0${(i % 9) + 1}-10`,
            }));

            setTasks(mock);
        };
        fetchTasks();
    }, []);

    // 🔹 Search + Filter
    const filtered = useMemo(() => {
        let data = tasks.filter(t =>
            t.title.toLowerCase().includes(search.toLowerCase())
        );

        if (status !== "all") {
            data = data.filter(t => t.status === status);
        }

        return data;
    }, [tasks, search, status]);

    // 🔹 Pagination
    const totalPages = Math.ceil(filtered.length / perPage);
    const paginated = filtered.slice((page - 1) * perPage, page * perPage);

    // 🔹 Actions
    const toggleTask = id => {
        setTasks(tasks =>
            tasks.map(t =>
                t.id === id
                    ? {
                        ...t,
                        status: t.status === "completed" ? "pending" : "completed",
                    }
                    : t
            )
        );
    };

    const deleteTask = id => {
        setTasks(tasks => tasks.filter(t => t.id !== id));
    };

    const saveTask = task => {
        if (task.id) {
            // update
            setTasks(prev => prev.map(t => (t.id === task.id ? task : t)));
        } else {
            // add
            setTasks(prev => [{ ...task, id: Date.now() }, ...prev]);
        }
        setOpen(false);
        setEditTask(null);
    };

    return (
        <div className="text-white">
            {/* 🔹 Controls */}
            <div className="flex flex-wrap gap-3 mb-6 bg-gray-700 p-4 rounded-xl shadow items-center">

                {/* Search */}
                <input
                    placeholder="Search tasks..."
                    className="p-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={search}
                    onChange={e => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

                {/* Filter */}
                <select
                    className="p-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={status}
                    onChange={e => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="all">All</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>

                {/* Add Button */}
                <button
                    onClick={() => {
                        setEditTask(null);
                        setOpen(true);
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md shadow"
                >
                    + Add Task
                </button>

            </div>

            {/* 🔹 Table */}
            <table className="w-full bg-gray-800 rounded">
                <thead>
                    <tr className="border-b border-gray-700">
                        <th className="p-2 text-left">Title</th>
                        <th>Status</th>
                        <th>Assigned</th>
                        <th>Due Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {paginated.map(t => (
                        <tr key={t.id} className="border-b border-gray-700">
                            <td className="p-2">{t.title}</td>
                            <td>
                                <span
                                    className={
                                        t.status === "completed"
                                            ? "text-green-400"
                                            : "text-yellow-400"
                                    }
                                >
                                    {t.status}
                                </span>
                            </td>
                            <td>{t.assignee}</td>
                            <td>{t.date}</td>
                            <td className="flex gap-2">
                                <button onClick={() => toggleTask(t.id)}>Toggle</button>
                                <button
                                    onClick={() => {
                                        setEditTask(t);
                                        setOpen(true);
                                    }}
                                >
                                    Edit
                                </button>
                                <button onClick={() => deleteTask(t.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* 🔹 Pagination */}
            <div className="flex gap-2 mt-4">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(p => p - 1)}
                    className="px-3 bg-gray-700 rounded"
                >
                    Prev
                </button>

                <span>
                    {page} / {totalPages || 1}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(p => p + 1)}
                    className="px-3 bg-gray-700 rounded"
                >
                    Next
                </button>
            </div>

            {/* 🔹 Modal */}
            {open && (
                <TaskModal
                    onClose={() => {
                        setOpen(false);
                        setEditTask(null);
                    }}
                    onSave={saveTask}
                    initialData={editTask}
                />
            )}
        </div>
    );
}