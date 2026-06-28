import { STATUS_OPTIONS, PRIORITY_OPTIONS, SORT_OPTIONS } from '../utils/validation';
import Input from './Input';
import Select from './Select';
import Button from './Button';

const TaskFilters = ({ filters, onFilterChange, onReset }) => {
  const statusOptions = [{ value: 'all', label: 'All Statuses' }, ...STATUS_OPTIONS.map((s) => ({ value: s.value, label: s.label }))];
  const priorityOptions = [{ value: 'all', label: 'All Priorities' }, ...PRIORITY_OPTIONS.map((p) => ({ value: p.value, label: p.label }))];
  const sortOptions = SORT_OPTIONS.map((s) => ({ value: s.value, label: s.label }));
  const sortOrderOptions = [
    { value: 'desc', label: 'Descending' },
    { value: 'asc', label: 'Ascending' },
  ];

  return (
    <div className="filters-bar">
      <div className="filters-search">
        <Input
          name="search"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />
      </div>

      <div className="filters-controls">
        <Select
          name="status"
          value={filters.status}
          onChange={(e) => onFilterChange('status', e.target.value)}
          options={statusOptions}
          aria-label="Filter by status"
        />
        <Select
          name="priority"
          value={filters.priority}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          options={priorityOptions}
          aria-label="Filter by priority"
        />
        <Select
          name="sortBy"
          value={filters.sortBy}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          options={sortOptions}
          aria-label="Sort by"
        />
        <Select
          name="sortOrder"
          value={filters.sortOrder}
          onChange={(e) => onFilterChange('sortOrder', e.target.value)}
          options={sortOrderOptions}
          aria-label="Sort order"
        />
        <Button variant="ghost" onClick={onReset} type="button">
          Reset
        </Button>
      </div>
    </div>
  );
};

export default TaskFilters;
