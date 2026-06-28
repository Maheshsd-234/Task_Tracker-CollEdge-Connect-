import Button from './Button';

const EmptyState = ({ onAddTask }) => {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      </div>
      <h3 className="empty-state-title">No tasks yet</h3>
      <p className="empty-state-text">
        Get started by creating your first task. Stay organized and boost your productivity!
      </p>
      <Button variant="primary" onClick={onAddTask}>
        Create Your First Task
      </Button>
    </div>
  );
};

export default EmptyState;
