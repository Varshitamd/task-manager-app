import React, { useState, useEffect } from "react";

const EditTaskModal = ({ task, onClose, onSave }) => {
  const [editedTask, setEditedTask] = useState(task);

  useEffect(() => {
    setEditedTask(task); // reset form on every open
  }, [task]);

  const handleChange = (field, value) => {
    setEditedTask((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!editedTask.taskDetails || !editedTask.assignedTo) {
      alert("Please fill all required fields");
      return;
    }
    onSave(editedTask);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-[32rem] max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Edit Task</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Task Details</label>
            <textarea
              value={editedTask.taskDetails || ''}
              onChange={(e) => handleChange("taskDetails", e.target.value)}
              className="w-full border px-3 py-2 rounded"
              rows={3}
              placeholder="Task Details"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assignment Date</label>
              <input
                type="date"
                value={editedTask.dateOfAssignment || ''}
                onChange={(e) => handleChange("dateOfAssignment", e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Deadline</label>
              <input
                type="date"
                value={editedTask.deadline || ''}
                onChange={(e) => handleChange("deadline", e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Assigned To</label>
              <input
                value={editedTask.assignedTo || ''}
                onChange={(e) => handleChange("assignedTo", e.target.value)}
                className="w-full border px-3 py-2 rounded"
                placeholder="Assigned To"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Assigned By</label>
              <input
                value={editedTask.assignedByPerson || ''}
                onChange={(e) => handleChange("assignedByPerson", e.target.value)}
                className="w-full border px-3 py-2 rounded"
                placeholder="Assigned By"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                value={editedTask.priority || 'Medium'}
                onChange={(e) => handleChange("priority", e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={editedTask.status || 'todo'}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full border px-3 py-2 rounded"
              >
                <option value="todo">Todo</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In-Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Remarks</label>
            <textarea
              value={editedTask.remarks || ''}
              onChange={(e) => handleChange("remarks", e.target.value)}
              className="w-full border px-3 py-2 rounded"
              rows={2}
              placeholder="Remarks"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;
