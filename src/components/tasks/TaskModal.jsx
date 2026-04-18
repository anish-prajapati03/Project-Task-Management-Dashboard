import { useEffect, useState } from "react";

export default function TaskModal({ onClose, onSave, initialData }) {
    const [form, setForm] = useState({
        title: "",
        assignee: "",
        status: "pending",
        date: "",
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setForm(initialData);
        }
    }, [initialData]);

    const validate = () => {
        const err = {};
        if (!form.title.trim()) err.title = "Title is required";
        if (!form.assignee) err.assignee = "Select user";
        if (!form.date) err.date = "Date required";
        return err;
    };

    const handleSubmit = () => {
        const err = validate();
        if (Object.keys(err).length) {
            setErrors(err);
            return;
        }
        onSave(form);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-gray-500 text-gray-800 p-6 rounded-xl w-96 shadow-lg">

                <h2 className="text-xl font-semibold mb-4">
                    {initialData ? "Edit Task" : "Add Task"}
                </h2>

                {/* Title */}
                <input
                    placeholder="Title"
                    className="w-full p-2 mb-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                />
                {errors.title && (
                    <p className="text-red-500 text-sm">{errors.title}</p>
                )}

                {/* Assignee */}
                <select
                    className="w-full p-2 mt-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={form.assignee}
                    onChange={e => setForm({ ...form, assignee: e.target.value })}
                >
                    <option value="">Select User</option>
                    <option>Anish</option>
                    <option>Virat</option>
                    <option>Akash</option>
                </select>
                {errors.assignee && (
                    <p className="text-red-500 text-sm">{errors.assignee}</p>
                )}

                {/* Date */}
                <input
                    type="date"
                    className="w-full p-2 mt-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                />
                {errors.date && (
                    <p className="text-red-500 text-sm">{errors.date}</p>
                )}

                {/* Status */}
                <select
                    className="w-full p-2 mt-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>

                {/* Buttons */}
                <div className="flex justify-end gap-2 mt-5">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                    >
                        Save
                    </button>
                </div>

            </div>
        </div>
    );
}