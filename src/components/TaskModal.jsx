import { useState } from "react";
import axios from "axios";

export default function TaskModal({ isOpen, onClose, refreshTasks }) {
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [startDate, setStartDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !assignedTo.trim()) return;

    const userRole = localStorage.getItem("userRole") || "admin";

    // ✅ Build new task object
    const newTask = {
      title,
      assignedTo,
      startDate,
      endDate: deadline,
      description,
      createdBy: userRole,
      status: "todo",
    };

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/tasks", newTask);

      if (res.data.success) {
        alert("✅ Task created and email sent to user!");
        refreshTasks?.(); // reload tasks list if parent passed function
        onClose();
      } else {
        alert("⚠️ Task created but email may not have been sent.");
      }
    } catch (err) {
      console.error("❌ Error creating task:", err);
      alert("Failed to create task. Please check backend connection.");
    } finally {
      setLoading(false);
    }

    // Reset form
    setTitle("");
    setAssignedTo("");
    setStartDate("");
    setDeadline("");
    setDescription("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-[420px] relative">
        <h2 className="text-lg font-semibold mb-4">Add Task</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task Title */}
          <div>
            <label className="block text-sm mb-1 font-medium">Task Title</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              required
            />
          </div>

          {/* Assign Task */}
          <div>
            <label className="block text-sm mb-1 font-medium">Assign Task To</label>
            <input
              type="email"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter user email"
              required
            />
          </div>

          {/* Start Date & Deadline */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1 font-medium">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1 font-medium">Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm mb-1 font-medium">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
              placeholder="Enter task details..."
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-100 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 text-sm"
            >
              {loading ? "Creating..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
