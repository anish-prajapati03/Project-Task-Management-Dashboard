import { useEffect, useState } from "react";
import axios from "axios";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sort, setSort] = useState("");

    // 🔹 Mock API using axios
    useEffect(() => {
        const fetchProjects = async () => {
            // simulate API
            const res = await axios.get(
                "https://jsonplaceholder.typicode.com/todos?_limit=8"
            );

            const mockProjects = res.data.map((item, i) => ({
                id: item.id,
                name: `Project ${i + 1}`,
                description: item.title,
                tasks: Math.floor(Math.random() * 20) + 1,
                status: item.completed ? "completed" : "active",
            }));

            setProjects(mockProjects);
        };

        fetchProjects();
    }, []);

    // 🔹 Search
    let filtered = projects.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    // 🔹 Filter
    if (status !== "all") {
        filtered = filtered.filter(p => p.status === status);
    }

    // 🔹 Sort
    if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "tasks") {
        filtered.sort((a, b) => b.tasks - a.tasks);
    }

    return (
        <div className="text-white">
            {/* 🔹 Controls */}
            <div className="flex gap-4 mb-6 flex-wrap bg-gray-700 p-4 rounded-xl shadow">

                <input
                    placeholder="Search projects..."
                    className="p-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    className="p-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value="all">All</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                </select>

                <select
                    className="p-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={e => setSort(e.target.value)}
                >
                    <option value="">Sort</option>
                    <option value="name">By Name</option>
                    <option value="tasks">By Task Count</option>
                </select>

            </div>

            {/* 🔹 Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filtered.map(project => (
                    <div
                        key={project.id}
                        className={`p-4 rounded-xl bg-gray-800 border-l-4 ${project.status === "active"
                            ? "border-green-500"
                            : "border-blue-500"
                            }`}
                    >
                        <h2 className="text-lg font-bold">{project.name}</h2>
                        <p className="text-gray-400 text-sm mb-2">
                            {project.description}
                        </p>

                        <div className="flex justify-between text-sm">
                            <span>Tasks: {project.tasks}</span>
                            <span
                                className={`${project.status === "active"
                                    ? "text-green-400"
                                    : "text-blue-400"
                                    }`}
                            >
                                {project.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}