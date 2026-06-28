import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header';
import StatsCard from './components/StatsCard';
import TaskFilters from './components/TaskFilters';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import EmptyState from './components/EmptyState';
import Modal from './components/Modal';
import DeleteConfirm from './components/DeleteConfirm';
import Button from './components/Button';
import { STATUS_OPTIONS } from './utils/validation';
import './App.css';

function App() {
  const {
    tasks,
    stats,
    loading,
    filters,
    createTask,
    updateTask,
    deleteTask,
    updateFilter,
    resetFilters,
  } = useTasks();

  const [showFormModal, setShowFormModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowFormModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowFormModal(true);
  };

  const handleDeleteClick = (task) => {
    setDeletingTask(task);
    setShowDeleteModal(true);
  };

  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
      } else {
        await createTask(formData);
      }
      setShowFormModal(false);
      setEditingTask(null);
    } catch {
      // Error handled in hook
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async (id) => {
    setDeleteLoading(true);
    try {
      await deleteTask(id);
      setShowDeleteModal(false);
      setDeletingTask(null);
    } catch {
      // Error handled in hook
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (id, updates) => {
    await updateTask(id, updates);
  };

  const handleStatsClick = (status) => {
    updateFilter('status', filters.status === status ? 'all' : status);
  };

  return (
    <div className="app">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            borderRadius: '8px',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#f1f5f9' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' } },
        }}
      />

      <Header onAddTask={handleAddTask} />

      <main className="main-content">
        <section className="stats-section" aria-label="Task statistics">
          <StatsCard
            label="Total Tasks"
            count={stats.total}
            color="#6366f1"
            active={filters.status === 'all'}
            onClick={() => updateFilter('status', 'all')}
          />
          {STATUS_OPTIONS.map((status) => (
            <StatsCard
              key={status.value}
              label={status.label}
              count={stats[status.value] || 0}
              color={status.color}
              active={filters.status === status.value}
              onClick={() => handleStatsClick(status.value)}
            />
          ))}
        </section>

        <TaskFilters
          filters={filters}
          onFilterChange={updateFilter}
          onReset={resetFilters}
        />

        <div className="tasks-header">
          <h2 className="tasks-title">
            {filters.status === 'all' ? 'All Tasks' : `${STATUS_OPTIONS.find((s) => s.value === filters.status)?.label} Tasks`}
            <span className="tasks-count">({tasks.length})</span>
          </h2>
          <Button variant="primary" onClick={handleAddTask}>
            + Add Task
          </Button>
        </div>

        {loading ? (
          <div className="loading-state" role="status" aria-label="Loading tasks">
            <div className="spinner" />
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState onAddTask={handleAddTask} />
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteClick}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={showFormModal}
        onClose={() => {
          setShowFormModal(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowFormModal(false);
            setEditingTask(null);
          }}
          loading={formLoading}
        />
      </Modal>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeletingTask(null);
        }}
        title="Delete Task"
      >
        <DeleteConfirm
          task={deletingTask}
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setShowDeleteModal(false);
            setDeletingTask(null);
          }}
          loading={deleteLoading}
        />
      </Modal>

      <footer className="app-footer">
        <p>Built with MERN Stack &mdash; CollEdge Connect Internship Assignment</p>
      </footer>
    </div>
  );
}

export default App;
