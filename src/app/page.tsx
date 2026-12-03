"use client"
import TodoForm from "@/components/TodoForm";
import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<string[]>([]);

  function addTask(task: string): void {
    setTasks([...tasks, task]);
  }
  return (
   <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto mt-16 max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-center text-3xl font-bold">
          My Todo App
        </h1>

       <TodoForm onAddTask={addTask} />
        <ul className="mt-6 space-y-2">
          {tasks.map((task, ind) => (
            <li
              key={ind}
              className="rounded-lg bg-gray-100 p-3"
            >
              {task}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
