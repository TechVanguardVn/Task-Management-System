
const db = require('../config/database')


function getTasks(req, res) {
  try {
    const userId = req.user.id
    const { search, status, priority } = req.query

    let sql = `
      SELECT *
      FROM tasks
      WHERE user_id = ?
    `

    const params = [userId]

    // Search by task title
    if (search) {
      sql += ' AND title LIKE ?'
      params.push(`%${search.trim()}%`)
    }

    // Filter by status
    if (status) {
      sql += ' AND status = ?'
      params.push(status.toUpperCase())
    }

    // Filter by priority
    if (priority) {
      sql += ' AND priority = ?'
      params.push(priority.toUpperCase())
    }

    sql += ' ORDER BY created_at DESC'

    const tasks = db.prepare(sql).all(...params)

    return res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    })
  } catch (error) {
    console.error('Get tasks error:', error)

    return res.status(500).json({
      success: false,
      message: 'Không thể lấy danh sách công việc.',
    })
  }
}

function createTask(req, res) {
  try {
    const { title, description, status, priority, due_date } = req.body

    // Validate required fields
    if (!title || !due_date) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập tiêu đề và hạn hoàn thành.',
      })
    }

    const normalizedTitle = title.trim()

    if (!normalizedTitle) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề công việc không được để trống.',
      })
    }

    // Create task
    const result = db.prepare(`
      INSERT INTO tasks (
        user_id, title, description, status, priority, due_date
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      req.user.id,
      normalizedTitle,
      description || '',
      status || 'TODO',
      priority || 'MEDIUM',
      due_date
    )

    const task = db
      .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
      .get(result.lastInsertRowid, req.user.id)

    return res.status(201).json({
      success: true,
      message: 'Tạo công việc thành công.',
      task,
    })
  } catch (error) {
    console.error('Create task error:', error)

    return res.status(500).json({
      success: false,
      message: 'Không thể tạo công việc.',
    })
  }
}


function updateTask(req, res) {
  try {
    const taskId = req.params.id
    const { title, description, status, priority, due_date } = req.body

    // Check if task belongs to current user
    const existingTask = db
      .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
      .get(taskId, req.user.id)

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc.',
      })
    }

    const updatedTitle = title === undefined
      ? existingTask.title
      : title.trim()

    if (!updatedTitle) {
      return res.status(400).json({
        success: false,
        message: 'Tiêu đề công việc không được để trống.',
      })
    }

    const updatedStatus = status ?? existingTask.status
    const updatedPriority = priority ?? existingTask.priority

    if (!['TODO', 'IN_PROGRESS', 'DONE'].includes(updatedStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Trạng thái công việc không hợp lệ.',
      })
    }

    if (!['LOW', 'MEDIUM', 'HIGH'].includes(updatedPriority)) {
      return res.status(400).json({
        success: false,
        message: 'Mức ưu tiên không hợp lệ.',
      })
    }

    db.prepare(`
      UPDATE tasks
      SET title = ?,
          description = ?,
          status = ?,
          priority = ?,
          due_date = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND user_id = ?
    `).run(
      updatedTitle,
      description ?? existingTask.description,
      updatedStatus,
      updatedPriority,
      due_date ?? existingTask.due_date,
      taskId,
      req.user.id
    )

    const updatedTask = db
      .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
      .get(taskId, req.user.id)

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công.',
      task: updatedTask,
    })
  } catch (error) {
    console.error('Update task error:', error)

    return res.status(500).json({
      success: false,
      message: 'Không thể cập nhật công việc.',
    })
  }
}

function deleteTask(req, res) {
  try {
    const taskId = req.params.id

    // Check task ownership
    const existingTask = db
      .prepare('SELECT id FROM tasks WHERE id = ? AND user_id = ?')
      .get(taskId, req.user.id)

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc.',
      })
    }

    db.prepare(
      'DELETE FROM tasks WHERE id = ? AND user_id = ?'
    ).run(taskId, req.user.id)

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công.',
    })
  } catch (error) {
    console.error('Delete task error:', error)

    return res.status(500).json({
      success: false,
      message: 'Không thể xóa công việc.',
    })
  }
}

function getDashboardStats(req, res) {
  try {
    const userId = req.user.id

    const stats = db.prepare(`
      SELECT
        COUNT(*) AS total_tasks,
        SUM(CASE WHEN status = 'DONE' THEN 1 ELSE 0 END) AS completed_tasks,
        SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) AS in_progress_tasks,
        SUM(CASE WHEN status = 'TODO' THEN 1 ELSE 0 END) AS pending_tasks,
        SUM(
          CASE
            WHEN due_date >= date('now') AND status != 'DONE'
            THEN 1 ELSE 0
          END
        ) AS upcoming_tasks
      FROM tasks
      WHERE user_id = ?
    `).get(userId)

    return res.status(200).json({
      success: true,
      stats,
    })
  } catch (error) {
    console.error('Get dashboard stats error:', error)

    return res.status(500).json({
      success: false,
      message: 'Không thể lấy thống kê công việc.',
    })
  }
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
}
