import { useState, useEffect } from 'react';
import { fetchTasks, deleteTask as apiDeleteTask, updateTask as apiUpdateTask } from '../api';
import { useAuth } from '../context/AuthContext';
import EditTaskModal from '../components/EditTaskModal';

const UserDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);    useEffect(() => {
        loadTasks();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadTasks = async () => {
        setLoading(true);
        try {
            const all = await fetchTasks();
            // Filter tasks assigned to current user by email or id
            const my = all.filter(
                (t) => (t.assignedTo && user && t.assignedTo.toLowerCase() === (user.email || '').toLowerCase()) ||
                             (user && t.assignedTo === user.id)
            );
            setTasks(my);
        } catch (err) {
            console.error('Failed to load tasks for user dashboard', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this task?')) return;
        try {
            await apiDeleteTask(id);
            setTasks((prev) => prev.filter((t) => t.id !== id));
        } catch (err) {
            console.error('Delete failed', err);
            alert('Failed to delete task.');
        }
    };

    const handleSaveEdited = async (task) => {
        try {
            // map frontend shape to backend payload similar to TaskContext
            const payload = {
                title: (task.taskDetails || task.title || '').slice(0, 100),
                description: task.taskDetails || task.description || '',
                startDate: task.dateOfAssignment || task.startDate,
                endDate: task.deadline || task.endDate,
                assignedTo: task.assignedTo,
                assignedTime: task.assignedTime,
                assignedByTeam: task.assignedByTeam,
                assignedByPerson: task.assignedByPerson,
                remarks: task.remarks,
                priority: task.priority,
            };
            await apiUpdateTask(task.id, payload);
            setEditingTask(null);
            // refresh list
            await loadTasks();
        } catch (err) {
            console.error('Update failed', err);
            alert('Failed to update task.');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
        <p className="text-gray-600">Welcome, {user?.email}</p>
      </div>            <div className="overflow-x-auto bg-white rounded-lg shadow">
                <table className="min-w-full">
                    <thead>
                        <tr className="text-left border-b">
                            <th className="px-3 py-3 text-sm">Date of Assignment</th>
                            <th className="px-3 py-3 text-sm">Assigned Time</th>
                            <th className="px-3 py-3 text-sm">Deadline</th>
                            <th className="px-3 py-3 text-sm">Assigned to</th>
                            <th className="px-3 py-3 text-sm">Task Details</th>
                            <th className="px-3 py-3 text-sm">Assigned by</th>
                            <th className="px-3 py-3 text-sm">Priority</th>
                            <th className="px-3 py-3 text-sm">Status</th>
                            <th className="px-3 py-3 text-sm">Remarks</th>
                            <th className="px-3 py-3 text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.length === 0 ? (
                            <tr>
                                <td colSpan={10} className="p-6 text-center text-gray-500">No tasks assigned to you</td>
                            </tr>
                        ) : (
                            tasks.map((t) => (
                                <tr key={t.id} className="border-b align-top">
                                    <td className="px-3 py-2 text-sm">{t.startDate || t.dateOfAssignment || ''}</td>
                                    <td className="px-3 py-2 text-sm">{t.assignedTime || ''}</td>
                                    <td className="px-3 py-2 text-sm">{t.endDate || t.deadline || ''}</td>
                                    <td className="px-3 py-2 text-sm">{t.assignedTo}</td>
                                    <td className="px-3 py-2 text-sm whitespace-pre-wrap">{t.description || t.taskDetails || t.title}</td>
                                    <td className="px-3 py-2 text-sm">{t.assignedByPerson || ''}</td>
                                    <td className="px-3 py-2 text-sm">
                                        <span className={`px-2 py-1 rounded-full text-xs ${t.priority === 'High' ? 'bg-red-100 text-red-800' : t.priority === 'Low' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {t.priority || 'Medium'}
                                        </span>
                                    </td>
                                    <td className="px-3 py-2 text-sm">{t.status}</td>
                                    <td className="px-3 py-2 text-sm">{t.remarks || ''}</td>
                                    <td className="px-3 py-2 text-sm">
                                        <button className="bg-blue-500 text-white px-2 py-1 rounded mr-2" onClick={() => setEditingTask(t)}>Edit</button>
                                        <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDelete(t.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

      {/* Edit task modal */}
      {editingTask && (
        <EditTaskModal 
          task={editingTask} 
          onClose={() => setEditingTask(null)} 
          onSave={handleSaveEdited} 
        />
      )}
    </div>
  );
};

export default UserDashboard;