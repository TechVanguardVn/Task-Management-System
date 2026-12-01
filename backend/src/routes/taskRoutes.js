
const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
} = require('../controllers/taskController')

// Require authentication
router.use(authMiddleware)

router.get('/dashboard/stats', getDashboardStats)

router.get('/', getTasks)
router.post('/', createTask)
router.put('/:id', updateTask)
router.delete('/:id', deleteTask)

module.exports = router
