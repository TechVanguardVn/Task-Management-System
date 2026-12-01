
const bcrypt = require('bcryptjs')
const db = require('../config/database')

// Tài khoản demo
const DEMO_USER = {
  name: 'Demo User',
  email: 'demo@taskmanager.local',
  password: 'Demo123!',
}

// Tạo ngày theo số ngày chênh lệch so với hôm nay
function getDateAfter(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

const sampleTasks = [
  {
    title: 'Hoàn thiện giao diện Dashboard',
    description: 'Kiểm tra bố cục và các thành phần thống kê.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    due_date: getDateAfter(1),
  },
  {
    title: 'Xây dựng chức năng đăng nhập',
    description: 'Kiểm tra xác thực tài khoản người dùng.',
    status: 'TODO',
    priority: 'HIGH',
    due_date: getDateAfter(2),
  },
  {
    title: 'Kiểm tra API quản lý công việc',
    description: 'Kiểm tra tạo, sửa, xóa và lọc công việc.',
    status: 'DONE',
    priority: 'MEDIUM',
    due_date: getDateAfter(-1),
  },
  {
    title: 'Hoàn thiện tài liệu dự án',
    description: 'Bổ sung hướng dẫn cài đặt và sử dụng.',
    status: 'TODO',
    priority: 'LOW',
    due_date: getDateAfter(5),
  },
]

try {
  const seedDatabase = db.transaction(() => {
    // Tìm hoặc tạo tài khoản demo
    let user = db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(DEMO_USER.email)

    if (!user) {
      const passwordHash = bcrypt.hashSync(DEMO_USER.password, 10)

      const result = db.prepare(`
        INSERT INTO users (name, email, password_hash)
        VALUES (?, ?, ?)
      `).run(
        DEMO_USER.name,
        DEMO_USER.email,
        passwordHash
      )

      user = { id: Number(result.lastInsertRowid) }
      console.log('Created demo account.')
    } else {
      console.log('Demo account already exists.')
    }

    // Thêm công việc mẫu, không tạo trùng khi chạy lại
    const findTask = db.prepare(`
      SELECT id FROM tasks
      WHERE user_id = ? AND title = ?
    `)

    const insertTask = db.prepare(`
      INSERT INTO tasks (
        user_id,
        title,
        description,
        status,
        priority,
        due_date
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `)

    let addedTasks = 0

    for (const task of sampleTasks) {
      const existingTask = findTask.get(user.id, task.title)

      if (!existingTask) {
        insertTask.run(
          user.id,
          task.title,
          task.description,
          task.status,
          task.priority,
          task.due_date
        )

        addedTasks++
      }
    }

    console.log(`Added ${addedTasks} sample task(s).`)
  })

  seedDatabase()

  console.log('\nSeed completed successfully!')
  console.log('Demo email:', DEMO_USER.email)
  console.log('Demo password:', DEMO_USER.password)
} catch (error) {
  console.error('Seed failed:', error.message)
  process.exitCode = 1
} finally {
  db.close()
}
