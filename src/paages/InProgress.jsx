import { useState, useEffect } from "react";

export default function InProgress() {
  const [progressTasks, setProgressTasks] = useState([]);

  useEffect(() => {
    const allTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const filtered = allTasks.filter((task) => task.status === "in-progress");
    setProgressTasks(filtered);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        In Progress Tasks
      </h1>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        {progressTasks.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No “In Progress” tasks yet — update a task’s status to see it here.
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-700 border-b">
                <th className="p-2">Title</th>
                <th className="p-2">Description</th>
                <th className="p-2">Start Date</th>
                <th className="p-2">End Date</th>
                <th className="p-2">Assigned To</th>
              </tr>
            </thead>
            <tbody>
              {progressTasks.map((task) => (
                <tr key={task.id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-medium text-gray-800">{task.title}</td>
                  <td className="p-2 text-gray-600">{task.description}</td>
                  <td className="p-2 text-gray-600">{task.startDate}</td>
                  <td className="p-2 text-gray-600">{task.endDate}</td>
                  <td className="p-2 text-gray-600">{task.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
