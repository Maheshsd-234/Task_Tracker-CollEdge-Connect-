import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { taskService } from '../services/api';

const initialFilters = {
  status: 'all',
  priority: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  search: '',
};

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ todo: 0, 'in-progress': 0, completed: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await taskService.getAll(filters);
      setTasks(response.data);
      setStats(response.stats);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to fetch tasks';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      const response = await taskService.create(taskData);
      toast.success('Task created successfully!');
      await fetchTasks();
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      toast.error(message);
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await taskService.update(id, taskData);
      toast.success('Task updated successfully!');
      await fetchTasks();
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      toast.error(message);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      toast.success('Task deleted successfully!');
      await fetchTasks();
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      toast.error(message);
      throw err;
    }
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return {
    tasks,
    stats,
    loading,
    error,
    filters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    updateFilter,
    resetFilters,
  };
};
