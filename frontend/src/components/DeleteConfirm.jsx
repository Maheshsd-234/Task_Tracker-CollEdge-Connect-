import Button from './Button';

const DeleteConfirm = ({ task, onConfirm, onCancel, loading }) => {
  if (!task) return null;

  return (
    <div className="delete-confirm">
      <p className="delete-confirm-text">
        Are you sure you want to delete <strong>&quot;{task.title}&quot;</strong>?
        This action cannot be undone.
      </p>
      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button variant="danger" onClick={() => onConfirm(task._id)} loading={loading}>
          Delete Task
        </Button>
      </div>
    </div>
  );
};

export default DeleteConfirm;
