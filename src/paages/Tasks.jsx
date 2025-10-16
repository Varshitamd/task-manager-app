import { useState, useEffect } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    assignedTo: "",
    status: "todo",
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/tasks");
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("❌ Failed to load tasks:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTask((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!newTask.title || !newTask.assignedTo) {
      alert("⚠️ Please fill all required fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        const saved = await res.json();
        setTasks((prev) => [...prev, saved]);
        setShowModal(false);
        alert("✅ Task created successfully!");
        setNewTask({
          title: "",
          description: "",
          startDate: "",
          endDate: "",
          assignedTo: "",
          status: "todo",
        });
      } else {
        alert("❌ Failed to save task. Check backend logs.");
      }
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        const updated = await res.json();
        setTasks((prev) =>
          prev.map((task) => (task.id === id ? updated.task : task))
        );
      } else {
        alert("❌ Failed to update status.");
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      } else {
        alert("❌ Failed to delete task.");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Task Management</h2>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Create Task
        </button>
      </div>

      <div className="bg-white border rounded-lg shadow-sm p-6">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No tasks found yet.</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-700 border-b">
                <th className="p-2">Title</th>
                <th className="p-2">Description</th>
                <th className="p-2">Start Date</th>
                <th className="p-2">Deadline</th>
                <th className="p-2">Assigned To</th>
                <th className="p-2">Status</th>
                <th className="p-2">Delete</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-medium text-gray-800">{task.title}</td>
                  <td className="p-2 text-gray-600">{task.description}</td>
                  <td className="p-2 text-gray-600">{task.startDate}</td>
                  <td className="p-2 text-gray-600">{task.endDate}</td>
                  <td className="p-2 text-gray-600">{task.assignedTo}</td>
                  <td className="p-2 text-gray-600">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task.id, e.target.value)
                      }
                      className="border rounded px-2 py-1 text-sm capitalize"
                    >
                      <option value="todo">Todo</option>
                      <option value="inprogress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                  <td className="p-2 text-red-500">
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="hover:underline text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Create Task</h3>
            <form onSubmit={handleAddTask} className="space-y-3">
              <input
                type="text"
                name="title"
                placeholder="Task Title"
                value={newTask.title}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <textarea
                name="description"
                placeholder="Task Description"
                value={newTask.description}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
              <input
                type="date"
                name="startDate"
                value={newTask.startDate}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="date"
                name="endDate"
                value={newTask.endDate}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="email"
                name="assignedTo"
                placeholder="Assigned To (email)"
                value={newTask.assignedTo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <div className="flex justify-end space-x-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
