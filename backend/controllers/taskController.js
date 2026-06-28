const Task = require('../models/Task');

const PRIORITY_ORDER = { high: 3, medium: 2, low: 1 };

const buildSortQuery = (sortBy, sortOrder) => {
  if (sortBy === 'priority') {
    return null;
  }
  const order = sortOrder === 'asc' ? 1 : -1;
  return { [sortBy]: order };
};

const sortByPriority = (tasks, sortOrder) => {
  return [...tasks].sort((a, b) => {
    const diff = PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
    return sortOrder === 'asc' ? -diff : diff;
  });
};

exports.getAllTasks = async (req, res) => {
  try {
    const {
      status = 'all',
      priority = 'all',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search = '',
    } = req.query;

    const filter = {};

    if (status !== 'all') {
      filter.status = status;
    }

    if (priority !== 'all') {
      filter.priority = priority;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const sort = buildSortQuery(sortBy, sortOrder);
    let tasks = await Task.find(filter).sort(sort || { createdAt: -1 });

    if (sortBy === 'priority') {
      tasks = sortByPriority(tasks, sortOrder);
    }

    const stats = await Task.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statsMap = { todo: 0, 'in-progress': 0, completed: 0, total: 0 };
    stats.forEach((s) => {
      statsMap[s._id] = s.count;
      statsMap.total += s.count;
    });

    res.json({
      success: true,
      count: tasks.length,
      stats: statsMap,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
      error: error.message,
    });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task',
      error: error.message,
    });
  }
};

exports.createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create task',
      error: error.message,
    });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update task',
      error: error.message,
    });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    res.json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete task',
      error: error.message,
    });
  }
};
