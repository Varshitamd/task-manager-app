import { useState, useEffect } from 'react';
import { fetchTasks } from '../api';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskTable from '../components/TaskTable';

const AdminDashboard = () => {
    const { user } = useAuth();
    const { tasks, addTask } = useTasks();
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        dateOfAssignment: '',
        assignedTime: '',
        deadline: '',
        assignedTo: '',
        taskDetails: '',
        assignedByPerson: '',
        status: 'todo',
        remarks: ''
        ,priority: 'Medium'
    });

    useEffect(() => {
        // Optionally load from backend on first render - keep quick localStorage fallback via TaskContext
        const load = async () => {
            setLoading(true);
            try {
                // Leave as optional: comment in if you want to fetch from API
                // const tasksData = await fetchTasks();
                // // If you prefer backend source, you could sync into TaskContext here
            } catch (err) {
                console.error('Error fetching tasks:', err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const totals = {
        total: tasks.length,
        todo: tasks.filter(t => (t.status || '').toLowerCase() === 'todo').length,
        pending: tasks.filter(t => (t.status || '').toLowerCase() === 'pending').length,
        inProgress: tasks.filter(t => (t.status || '').toLowerCase().includes('progress')).length,
        completed: tasks.filter(t => (t.status || '').toLowerCase().includes('completed')).length,
    };

    const handleChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

    const handleCreate = async (e) => {
        e.preventDefault();
        // Basic validation
        if (!form.dateOfAssignment || !form.assignedTo || !form.taskDetails) return;
        // Await backend create (TaskContext will fallback to local if backend unavailable)
        await addTask({ ...form });
        setForm({
            dateOfAssignment: '',
            assignedTime: '',
            deadline: '',
            assignedTo: '',
            taskDetails: '',
            assignedByPerson: '',
            status: 'todo',
            remarks: ''
            ,priority: 'Medium'
        });
        setShowForm(false);
    };

    const exportCsv = () => {
        const header = [
            'Date of Assignment',
            'Assigned Time',
            'Deadline',
            'Assigned to',
            'Task Details',
            'Assigned by',
            'Status',
            'Remarks'
        ];

        const rows = tasks.map(t => [
            t.dateOfAssignment || '',
            t.assignedTime || '',
            t.deadline || '',
            t.assignedTo || '',
            (t.taskDetails || '').replace(/\n/g, ' '),
            t.assignedByPerson || '',
            t.status || '',
            (t.remarks || '').replace(/\n/g, ' '),
        ]);

        const csv = [header, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tasks-export.csv';
        a.click();
        URL.revokeObjectURL(url);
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
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
                    <p className="text-gray-600">Welcome, {user?.email}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        className="bg-blue-600 text-white px-3 py-2 rounded"
                        onClick={() => setShowForm((s) => !s)}
                    >
                        {showForm ? 'Cancel' : 'Create Task'}
                    </button>
                    <button className="bg-gray-200 px-3 py-2 rounded" onClick={exportCsv}>Export CSV</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Total Tasks</h3>
                    <p className="text-3xl font-bold text-blue-600">{totals.total}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Todo</h3>
                    <p className="text-3xl font-bold text-indigo-600">{totals.todo}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Pending</h3>
                    <p className="text-3xl font-bold text-gray-600">{totals.pending}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">In Progress</h3>
                    <p className="text-3xl font-bold text-yellow-600">{totals.inProgress}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold text-gray-700">Completed</h3>
                    <p className="text-3xl font-bold text-green-600">{totals.completed}</p>
                </div>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-semibold mb-4">Create Task</h2>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm">Date of Assignment</label>
                            <input value={form.dateOfAssignment} onChange={e => handleChange('dateOfAssignment', e.target.value)} className="w-full border p-2 rounded" type="date" />
                        </div>
                        <div>
                            <label className="text-sm">Assigned Time</label>
                            <select value={form.assignedTime} onChange={e => handleChange('assignedTime', e.target.value)} className="w-full border p-2 rounded">
                                <option value="">Select</option>
                                <option value="1st Half">1st Half</option>
                                <option value="2nd Half">2nd Half</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm">Deadline</label>
                            <input value={form.deadline} onChange={e => handleChange('deadline', e.target.value)} className="w-full border p-2 rounded" type="date" />
                        </div>
                        <div>
                            <label className="text-sm">Assigned to</label>
                            <input value={form.assignedTo} onChange={e => handleChange('assignedTo', e.target.value)} className="w-full border p-2 rounded" />
                        </div>

                        <div>
                            <label className="text-sm">Priority</label>
                            <select value={form.priority} onChange={e => handleChange('priority', e.target.value)} className="w-full border p-2 rounded">
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-sm">Task Details</label>
                            <textarea value={form.taskDetails} onChange={e => handleChange('taskDetails', e.target.value)} className="w-full border p-2 rounded" rows={3} />
                        </div>

                        <div>
                            <label className="text-sm">Assigned by</label>
                            <input value={form.assignedByPerson} onChange={e => handleChange('assignedByPerson', e.target.value)} className="w-full border p-2 rounded" />
                        </div>
                        <div>
                            <label className="text-sm">Status</label>
                                <select value={form.status} onChange={e => handleChange('status', e.target.value)} className="w-full border p-2 rounded">
                                    <option value="todo">Todo</option>
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In-Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="text-sm">Remarks</label>
                            <textarea value={form.remarks} onChange={e => handleChange('remarks', e.target.value)} className="w-full border p-2 rounded" rows={2} />
                        </div>

                        <div className="md:col-span-2 flex justify-end">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded">Create Task</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-4">Tasks</h2>
                <TaskTable />
            </div>
        </div>
    );
}

export default AdminDashboard;