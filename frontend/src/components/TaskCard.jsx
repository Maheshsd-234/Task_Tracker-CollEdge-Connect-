import {
  STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  formatDate,
  isOverdue,
  getStatusLabel,
  getPriorityLabel,
} from '../utils/validation';
import Button from './Button';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const statusOption = STATUS_OPTIONS.find((s) => s.value === task.status);
  const priorityOption = PRIORITY_OPTIONS.find((p) => p.value === task.priority);
  const overdue = isOverdue(task.dueDate, task.status);

  const handleStatusToggle = () => {
    const statusFlow = { todo: 'in-progress', 'in-progress': 'completed', completed: 'todo' };
    onStatusChange(task._id, { status: statusFlow[task.status] });
  };

  return (
    <article className={`task-card ${task.status === 'completed' ? 'task-completed' : ''}`}>
      <div className="task-card-header">
        <div className="task-badges">
          <span
            className="badge badge-status"
            style={{ backgroundColor: `${statusOption?.color}20`, color: statusOption?.color }}
          >
            {getStatusLabel(task.status)}
          </span>
          <span
            className="badge badge-priority"
            style={{ backgroundColor: `${priorityOption?.color}20`, color: priorityOption?.color }}
          >
            {getPriorityLabel(task.priority)}
          </span>
        </div>
        <div className="task-actions">
          <button
            className="action-btn action-btn-status"
            onClick={handleStatusToggle}
            title="Change status"
            type="button"
            aria-label="Change task status"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
            </svg>
          </button>
          <button
            className="action-btn action-btn-edit"
            onClick={() => onEdit(task)}
            title="Edit task"
            type="button"
            aria-label="Edit task"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            className="action-btn action-btn-delete"
            onClick={() => onDelete(task)}
            title="Delete task"
            type="button"
            aria-label="Delete task"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            </svg>
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-footer">
        {task.dueDate && (
          <span className={`task-due-date ${overdue ? 'task-overdue' : ''}`}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {overdue ? 'Overdue: ' : 'Due: '}
            {formatDate(task.dueDate)}
          </span>
        )}
        <span className="task-created">
          Created {formatDate(task.createdAt)}
        </span>
      </div>
    </article>
  );
};

export default TaskCard;
