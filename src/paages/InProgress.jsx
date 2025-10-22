import { useEffect, useState } from "react";

export default function InProgress() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/tasks");
      const data = await res.json();
      const filtered = data.filter((task) => task.status === "inprogress");
      setTasks(filtered);
    } catch (err) {
      console.error("❌ Error loading in-progress tasks:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🟡 In Progress Tasks</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks in progress.</p>
      ) : (
        <ul className="space-y-4">
          {tasks.map((task) => (
            <li key={task.id} className="bg-yellow-100 p-4 rounded shadow">
              <h3 className="text-lg font-semibold">{task.title}</h3>
              <p>{task.description}</p>
              <p className="text-sm text-gray-600">
                Assigned to: {task.assignedTo}
              </p>
              <p className="text-sm text-gray-600">
                Deadline: {task.endDate}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
