import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Dashboard() {
    const { state } = useContext(AppContext);

    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.status === "completed").length;

    return (
        <div className="grid grid-cols-4 gap-4">
            <Card title="Projects" value={state.projects.length} />
            <Card title="Total Tasks" value={total} />
            <Card title="Completed" value={completed} />
            <Card title="Pending" value={total - completed} />
        </div>
    );
}

function Card({ title, value }) {
    return (
        <div className="bg-gray-800 p-5 rounded-xl">
            <p>{title}</p>
            <h2 className="text-2xl font-bold">{value}</h2>
        </div>
    );
}