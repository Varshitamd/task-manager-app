import { createContext, useContext, useState, useEffect } from "react";
import { fetchTasks, createTask, updateTask as apiUpdateTask, updateTaskStatus as apiUpdateTaskStatus, deleteTask as apiDeleteTask } from '../api';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const serverTasks = await fetchTasks();
        if (Array.isArray(serverTasks) && mounted) {
          // Map server shape to frontend shape
          const mapped = serverTasks.map((t) => ({
            id: t.id,
            dateOfAssignment: t.startDate || '',
            assignedTime: t.assignedTime || '',
            assignedByTeam: t.assignedByTeam || '',
            assignedTo: t.assignedTo || '',
            taskDetails: t.description || t.title || '',
            deadline: t.endDate || '',
            assignedByPerson: t.assignedByPerson || '',
            status: t.status || '',
            remarks: t.remarks || '',
            priority: t.priority || 'Medium'
          }));
          setTasks(mapped);
          return;
        }
      } catch (err) {
        console.warn('Could not load tasks from server, falling back to localStorage', err.message || err);
      }

      const stored = localStorage.getItem("tasks");
      if (stored && mounted) setTasks(JSON.parse(stored));
    };

    load();
    return () => { mounted = false };
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks((prev) => [...prev, task]);

  // Add a task; persist to backend if available, else local
  const addTaskWithId = async (task) => {
    try {
      // Map frontend shape to backend expected fields
      const payload = {
        title: (task.taskDetails || task.title || '').slice(0, 100),
        description: task.taskDetails || task.description || '',
        startDate: task.dateOfAssignment || new Date().toISOString().slice(0,10),
        endDate: task.deadline || task.dateOfAssignment || new Date().toISOString().slice(0,10),
        assignedTo: task.assignedTo || task.assigned_to || '',
        assignedTime: task.assignedTime || '',
        assignedByTeam: task.assignedByTeam || '',
  assignedByPerson: task.assignedByPerson || '',
  remarks: task.remarks || '',
  priority: task.priority || 'Medium',
      };

      const saved = await createTask(payload);
      // Map back to frontend shape
      const mapped = {
        id: saved.id,
        dateOfAssignment: saved.startDate || payload.startDate,
        assignedTime: saved.assignedTime || task.assignedTime || '',
        assignedByTeam: saved.assignedByTeam || task.assignedByTeam || '',
        assignedTo: saved.assignedTo || payload.assignedTo,
        taskDetails: saved.description || saved.title || payload.description,
        deadline: saved.endDate || payload.endDate || task.deadline || '',
        assignedByPerson: saved.assignedByPerson || task.assignedByPerson || '',
        status: saved.status || task.status || 'todo',
        remarks: saved.remarks || task.remarks || '',
        priority: saved.priority || task.priority || 'Medium',
      };

      setTasks((prev) => [...prev, mapped]);
      return mapped;
    } catch (err) {
      console.warn('Create task failed, adding locally', err.message || err);
      const id = task.id || Date.now();
      const local = { id, ...task };
      setTasks((prev) => [...prev, local]);
      return local;
    }
  };

  // Update a task by id with a partial changes object, persist to backend
  const updateTask = async (id, changes) => {
    try {
      // If only status changed, use the status endpoint to preserve history
      if (changes.status && Object.keys(changes).length === 1) {
        await apiUpdateTaskStatus(id, changes.status);
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
        return;
      }


      // Map frontend changes back to backend shape when doing full update
      const payload = {
        title: (changes.taskDetails || changes.title || '').slice(0, 100),
        description: changes.taskDetails || changes.description || '',
        startDate: changes.dateOfAssignment,
        endDate: changes.deadline || changes.dateOfAssignment,
        assignedTo: changes.assignedTo,
        assignedTime: changes.assignedTime,
        assignedByTeam: changes.assignedByTeam,
        assignedByPerson: changes.assignedByPerson,
        remarks: changes.remarks,
        priority: changes.priority,
      };

      // Call backend update (if available)
      await apiUpdateTask(id, payload);
      // Update local state
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    } catch (err) {
      console.warn('Update task failed, applying locally', err.message || err);
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    }
  };

  // Delete a task by id
  const deleteTask = async (id) => {
    try {
      // Call the API first
      await apiDeleteTask(id);
      // If successful, update the local state
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.warn('Delete task failed', err.message || err);
      // You might want to show an error message to the user here
      alert('Failed to delete task. Please try again.');
    }
  };

  const updateTaskStatus = (index, status) => {
    setTasks((prev) =>
      prev.map((t, i) => (i === index ? { ...t, status } : t))
    );
  };

  const markCompleted = (index) => updateTaskStatus(index, "COMPLETED");

  return (
    <TaskContext.Provider value={{ tasks, addTask: addTaskWithId, updateTask, updateTaskStatus, markCompleted, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
