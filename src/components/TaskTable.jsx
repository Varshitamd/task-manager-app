import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import EditTaskModal from './EditTaskModal';

export default function TaskTable() {
  const { tasks, updateTask, deleteTask } = useTasks();
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  // date filters removed to keep assignee-only filter as requested
  const [assignedToFilter, setAssignedToFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    let out = tasks;

    // search text
    if (search) {
      const q = search.toLowerCase();
      out = out.filter((t) =>
        [
          t.dateOfAssignment,
          t.assignedTime,
          t.deadline,
          t.assignedTo,
          t.taskDetails,
          t.assignedByPerson,
          t.status,
          t.remarks,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }

    // date range filtering removed (assignee-only filter requested)

    // assignedTo filter
    if (assignedToFilter) {
      out = out.filter((t) => (t.assignedTo || '').toLowerCase() === assignedToFilter.toLowerCase());
    }

    // status filter - allow matching todo/pending/in-progress/completed
    if (statusFilter) {
      out = out.filter((t) => ((t.status || '').toLowerCase() === statusFilter.toLowerCase()));
    }

    return out;
  }, [tasks, search, assignedToFilter, statusFilter]);

  const statusClasses = (s) => {
    const st = (s || '').toLowerCase();
    if (st === 'completed' || st === 'complete') return 'bg-green-100 text-green-800';
    if (st === 'in-progress' || st === 'in progress') return 'bg-yellow-100 text-yellow-800';
    if (st === 'pending') return 'bg-gray-100 text-gray-800';
    if (st === 'todo') return 'bg-blue-100 text-blue-800';
    return 'bg-gray-100 text-gray-800';
  };

  const handleStatusChange = async (id, value) => {
    await updateTask(id, { status: value });
  };

  const handleRemarksChange = async (id, value) => {
    // For now, update immediately. Could debounce to reduce API calls.
    await updateTask(id, { remarks: value });
  };

  return (
    <div>
      <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex items-center space-x-2">
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            placeholder="Search tasks..."
            className="border p-2 rounded w-64"
          />
        </div>

        <div className="flex items-center space-x-2">
          <select value={assignedToFilter} onChange={e => { setAssignedToFilter(e.target.value); setCurrentPage(1); }} className="border p-2 rounded">
            <option value="">All assignees</option>
            {[...new Set(tasks.map(t => t.assignedTo).filter(Boolean))].map(a => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>

          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }} className="border p-2 rounded">
            <option value="">All statuses</option>
            <option value="todo">Todo</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="text-left border-b">
              <th className="px-3 py-2">Date of Assignment</th>
              <th className="px-3 py-2">Assigned Time</th>
              <th className="px-3 py-2">Deadline</th>
              <th className="px-3 py-2">Assigned to</th>
              <th className="px-3 py-2">Task Details</th>
              <th className="px-3 py-2">Assigned by</th>
              <th className="px-3 py-2">Priority</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Remarks</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-6 text-center text-gray-500">
                  No tasks found
                </td>
              </tr>
            ) : (
              (() => {
                const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
                const start = (currentPage - 1) * pageSize;
                const pageSlice = filtered.slice(start, start + pageSize);
                return pageSlice.map((t) => (
                  <tr key={t.id} className="border-b align-top">
                    <td className="px-3 py-2 align-top text-sm">{t.dateOfAssignment}</td>
                    <td className="px-3 py-2 align-top text-sm">{t.assignedTime}</td>
                    <td className="px-3 py-2 align-top text-sm">
                      <input
                        type="date"
                        className="border p-1 rounded text-sm"
                        value={t.deadline || ''}
                        onChange={e => updateTask(t.id, { ...t, deadline: e.target.value })}
                      />
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <input
                        className="border p-1 rounded text-sm"
                        value={t.assignedTo || ''}
                        onChange={e => updateTask(t.id, { ...t, assignedTo: e.target.value })}
                      />
                    </td>
                    <td className="px-3 py-2 align-top text-sm whitespace-pre-wrap">
                      <textarea
                        className="border p-1 rounded text-sm w-40"
                        value={t.taskDetails || ''}
                        onChange={e => updateTask(t.id, { ...t, taskDetails: e.target.value })}
                        rows={2}
                      />
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <input
                        className="border p-1 rounded text-sm"
                        value={t.assignedByPerson || ''}
                        onChange={e => updateTask(t.id, { ...t, assignedByPerson: e.target.value })}
                      />
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <select
                        className={`border p-1 rounded text-sm ${
                          t.priority === 'High' ? 'bg-red-100 text-red-800' :
                          t.priority === 'Low' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}
                        value={t.priority || 'Medium'}
                        onChange={e => updateTask(t.id, { ...t, priority: e.target.value })}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <select
                        value={(t.status || '').toLowerCase() || 'todo'}
                        onChange={e => updateTask(t.id, { ...t, status: e.target.value })}
                        className="p-1 rounded text-sm"
                      >
                        <option value="todo">Todo</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In-Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      <div className={`inline-block ml-2 px-2 py-1 rounded-full text-xs ${statusClasses(t.status)}`}>
                        {t.status}
                      </div>
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <textarea
                        value={t.remarks || ''}
                        onChange={(e) => handleRemarksChange(t.id, e.target.value)}
                        className="border p-1 rounded w-60 text-sm"
                        rows={2}
                      />
                    </td>
                    <td className="px-3 py-2 align-top text-sm">
                      <button className="bg-red-500 text-white px-2 py-1 rounded mr-2" onClick={() => deleteTask(t.id)}>Delete</button>
                      <button 
                        className="bg-blue-500 text-white px-2 py-1 rounded"
                        onClick={() => setEditingTask(t)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ));
              })()
            )}
          </tbody>
        </table>
      </div>
      {/* Pagination controls */}
      <div className="flex items-center justify-between mt-4">
        <div>
          <label className="text-sm">Rows:</label>
          <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setCurrentPage(1); }} className="border p-1 rounded ml-2">
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} className="px-3 py-1 border rounded">Prev</button>
          <span className="text-sm">Page {currentPage} of {Math.max(1, Math.ceil(filtered.length / pageSize))}</span>
          <button onClick={() => setCurrentPage(p => Math.min(Math.max(1, Math.ceil(filtered.length / pageSize)), p + 1))} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
      {editingTask && (
        <EditTaskModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={async (updatedTask) => {
            await updateTask(updatedTask.id, updatedTask);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
