"use client";

import { ChangeEvent, useState } from "react";

interface TodoFormProps {
    onAddTask(task: string): void;
}

export default function TodoForm({ onAddTask }: TodoFormProps) {
    const [task, setTask] = useState<string>("");
    return (
        <div className="flex gap-2">
            <input
                type="text"
                value={task}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    setTask(e.target.value)
                }
                placeholder="Enter your task..."
                className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500" />

            <button onClick={() => {
                onAddTask(task);
                setTask("");
            }}
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">
                Add Task
            </button>
        </div>
    );
}
