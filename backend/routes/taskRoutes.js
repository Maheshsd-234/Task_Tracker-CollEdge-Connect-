const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { taskValidationRules } = require('../middleware/validation');

router.get('/', taskValidationRules.list, taskController.getAllTasks);
router.get('/:id', taskValidationRules.getById, taskController.getTaskById);
router.post('/', taskValidationRules.create, taskController.createTask);
router.put('/:id', taskValidationRules.update, taskController.updateTask);
router.delete('/:id', taskValidationRules.delete, taskController.deleteTask);

module.exports = router;
