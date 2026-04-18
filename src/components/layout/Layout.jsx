import { Link } from "react-router-dom";

export default function Layout({ children }) {
    return (
        <div className="flex min-h-screen bg-gray-900 text-white">
            <aside className="w-64 bg-gray-800 p-4">
                <h1 className="text-xl font-bold mb-4">Dashboard</h1>
                <nav className="flex flex-col gap-2">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/tasks">Tasks</Link>
                </nav>
            </aside>

            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}