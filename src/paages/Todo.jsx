import { useState, useEffect } from "react";

export default function TODO() {
  const [todoTasks, setTodoTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((task) => task.status === "todo");
        setTodoTasks(filtered);
      })
      .catch((err) => console.error("Failed to load tasks:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <span className="text-yellow-600 text-3xl">📝</span>
        Todo Tasks
      </h2>

      {todoTasks.length === 0 ? (
        <p className="text-gray-600">No tasks in TODO status.</p>
      ) : (
        <div className="space-y-4">
          {todoTasks.map((task) => (
            <div
              key={task.id}
              className="bg-yellow-50 border border-yellow-200 rounded p-4 shadow-sm"
            >
              <h3 className="font-bold text-lg text-gray-800">{task.title}</h3>
              <p className="text-sm text-gray-700 mb-2">{task.description}</p>
              <p className="text-sm text-gray-600">
                Assigned to: <span className="font-medium">{task.assignedTo}</span>
              </p>
              <p className="text-sm text-gray-600">
                Deadline: <span className="font-medium">{task.endDate}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
