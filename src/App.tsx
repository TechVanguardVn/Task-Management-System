
import { useState, useEffect, useCallback } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import TaskStats from './components/TaskStats'
import TaskList from './components/TaskList'
import AddTaskModal from './components/AddTaskModal'
import TaskDetailModal from './components/TaskDetailModal'
import UpcomingTasks from './components/UpcomingTasks'
import KanbanBoard from './components/KanbanBoard'
import Login from './components/Login'
import Register from './components/Register'
import { login as loginUser, register as registerUser } from './services/auth'
import {
  getTasks,
  getDashboardStats,
  createTask as createTaskApi,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from './services/tasks'
import type { DashboardStats } from './services/tasks'
import type { Task, TaskPriority, TaskStatus } from './types/task'

type Page = 'dashboard' | 'tasks' | 'kanban' | 'archive'

function App() {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('token')
  )

  const [authPage, setAuthPage] = useState<'login' | 'register'>('login')
  const [tasks, setTasks] = useState<Task[]>([])
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([])

  const [stats, setStats] = useState<DashboardStats>({
    total_tasks: 0,
    completed_tasks: 0,
    in_progress_tasks: 0,
    pending_tasks: 0,
    upcoming_tasks: 0,
  })

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [activePage, setActivePage] = useState<Page>('dashboard')

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all')
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'all'>('all')

  // Refresh filtered tasks
  const refreshFilteredTasks = useCallback(
    async (currentToken: string) => {
      const data = await getTasks(currentToken, {
        search: searchTerm,
        status: statusFilter,
        priority: priorityFilter,
      })

      setFilteredTasks(data)
    },
    [searchTerm, statusFilter, priorityFilter]
  )

  // Refresh dashboard statistics
  async function refreshStats(currentToken: string) {
    const data = await getDashboardStats(currentToken)
    setStats(data)
  }

  // Load all tasks
  useEffect(() => {
    if (!token) return

    const currentToken = token

    async function loadAllTasks() {
      try {
        const data = await getTasks(currentToken)
        setTasks(data)
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Không thể tải công việc.')
      }
    }

    loadAllTasks()
  }, [token])

  // Load filtered tasks
  useEffect(() => {
    if (!token) return

    const currentToken = token

    async function loadFilteredTasks() {
      try {
        await refreshFilteredTasks(currentToken)
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Không thể lọc công việc.')
      }
    }

    loadFilteredTasks()
  }, [token, refreshFilteredTasks])

  // Load dashboard statistics
  useEffect(() => {
    if (!token) return

    const currentToken = token

    async function loadStats() {
      try {
        await refreshStats(currentToken)
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Không thể tải thống kê.')
      }
    }

    loadStats()
  }, [token])

  // Login
  async function handleLogin(email: string, password: string) {
    try {
      const response = await loginUser(email, password)

      localStorage.setItem('token', response.token)
      setToken(response.token)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Đăng nhập thất bại.')
    }
  }

  // Register
  async function handleRegister(
    name: string,
    email: string,
    password: string
  ) {
    try {
      const response = await registerUser(name, email, password)

      localStorage.setItem('token', response.token)
      setToken(response.token)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Đăng ký thất bại.')
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem('token')

    setToken(null)
    setTasks([])
    setFilteredTasks([])
    setStats({
      total_tasks: 0,
      completed_tasks: 0,
      in_progress_tasks: 0,
      pending_tasks: 0,
      upcoming_tasks: 0,
    })

    setIsModalOpen(false)
    setEditingTask(null)
    setSelectedTask(null)
    setActivePage('dashboard')
    setAuthPage('login')
    setSearchTerm('')
    setStatusFilter('all')
    setPriorityFilter('all')
  }

  // Navigate
  function handleNavigate(page: Page) {
    setActivePage(page)
    setStatusFilter('all')
    setPriorityFilter('all')
  }

  // Create task
  async function handleAddTask(newTask: Task) {
    try {
      const createdTask = await createTaskApi(newTask, token!)

      setTasks((currentTasks) => [...currentTasks, createdTask])

      await refreshFilteredTasks(token!)
      await refreshStats(token!)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Không thể tạo công việc.')
    }
  }

  // Update task
  async function handleUpdateTask(updatedTask: Task) {
    try {
      const savedTask = await updateTaskApi(updatedTask, token!)

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === savedTask.id ? savedTask : task
        )
      )

      await refreshFilteredTasks(token!)
      await refreshStats(token!)

      setSelectedTask(null)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Không thể cập nhật công việc.')
    }
  }

  // Delete task
  async function handleDeleteTask(id: number) {
    const confirmed = window.confirm(
      'Bạn có chắc chắn muốn xóa công việc này không?'
    )

    if (!confirmed) return

    try {
      await deleteTaskApi(id, token!)

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
      )

      await refreshFilteredTasks(token!)
      await refreshStats(token!)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Không thể xóa công việc.')
    }
  }

  // Change task status
  async function handleStatusChange(id: number, status: TaskStatus) {
    const currentTask = tasks.find((task) => task.id === id)

    if (!currentTask || currentTask.status === status) return

    try {
      const updatedTask = {
        ...currentTask,
        status,
      }

      const savedTask = await updateTaskApi(updatedTask, token!)

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === savedTask.id ? savedTask : task
        )
      )

      await refreshFilteredTasks(token!)
      await refreshStats(token!)
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Không thể cập nhật trạng thái.')
    }
  }

  // Open add modal
  function openAddModal() {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  // Open edit modal
  function openEditModal(task: Task) {
    setSelectedTask(null)
    setEditingTask(task)
    setIsModalOpen(true)
  }

  // Close modal
  function closeModal() {
    setIsModalOpen(false)
    setEditingTask(null)
  }

  // Close detail modal
  function closeDetailModal() {
    setSelectedTask(null)
  }

  // My unfinished tasks, sorted by due date
  const myTasks = tasks
    .filter((task) => task.status !== 'completed')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  // Apply priority filter to my tasks
  const filteredMyTasks = myTasks.filter(
    (task) =>
      priorityFilter === 'all' || task.priority === priorityFilter
  )

  // Archived tasks
  const archivedTasks = tasks.filter(
    (task) => task.status === 'completed'
  )

  // Authentication
  if (!token) {
    if (authPage === 'login') {
      return (
        <Login
          onLogin={handleLogin}
          onShowRegister={() => setAuthPage('register')}
        />
      )
    }

    return (
      <Register
        onRegister={handleRegister}
        onShowLogin={() => setAuthPage('login')}
      />
    )
  }

  return (
    <div className="flex min-h-screen bg-[#f8f6fc]">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="min-w-0 flex-1 p-8">
        {activePage === 'dashboard' ? (
          <Header
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        ) : (
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800">
              {activePage === 'tasks' && 'Công việc của tôi'}
              {activePage === 'kanban' && 'Bảng Kanban'}
              {activePage === 'archive' && 'Kho lưu trữ'}
            </h1>

            <p className="mt-2 text-lg text-slate-500">
              {activePage === 'tasks' && 'Các công việc đang chờ và đang thực hiện, sắp xếp theo hạn hoàn thành'}
              {activePage === 'kanban' && 'Theo dõi tiến độ công việc bằng bảng kéo thả'}
              {activePage === 'archive' && 'Lưu giữ và xem lại những công việc đã hoàn thành'}
            </p>
          </div>
        )}

        {activePage !== 'archive' && (
          <button
            onClick={openAddModal}
            className="rounded-xl bg-[#8561ad] px-5 py-3 font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#704d98] hover:shadow-md"
          >
            + Thêm công việc
          </button>
        )}

        {activePage === 'dashboard' && (
          <>
            <TaskStats stats={stats} />
            <UpcomingTasks tasks={tasks} />

            <TaskList
              tasks={filteredTasks}
              onDelete={handleDeleteTask}
              onEdit={openEditModal}
              onView={setSelectedTask}
              statusFilter={statusFilter}
              priorityFilter={priorityFilter}
              onStatusChange={setStatusFilter}
              onPriorityChange={setPriorityFilter}
              pageSize={3}
            />
          </>
        )}

        {activePage === 'tasks' && (
          <TaskList
            tasks={filteredMyTasks}
            onDelete={handleDeleteTask}
            onEdit={openEditModal}
            onView={setSelectedTask}
            statusFilter="all"
            priorityFilter={priorityFilter}
            onStatusChange={() => {}}
            onPriorityChange={setPriorityFilter}
            showStatusFilter={false}
            title="Công việc chưa hoàn thành"
            emptyMessage="Bạn không có công việc nào đang chờ hoặc đang thực hiện."
            pageSize={5}
          />
        )}

        {activePage === 'kanban' && (
          <KanbanBoard
            tasks={tasks}
            onStatusChange={handleStatusChange}
          />
        )}

        {activePage === 'archive' && (
          <TaskList
            tasks={archivedTasks}
            onDelete={handleDeleteTask}
            onEdit={openEditModal}
            onView={setSelectedTask}
            statusFilter="all"
            priorityFilter="all"
            onStatusChange={() => {}}
            onPriorityChange={() => {}}
            showStatusFilter={false}
            showPriorityFilter={false}
            showActions={false}
            title="Công việc đã hoàn thành"
            emptyMessage="Kho lưu trữ hiện chưa có công việc nào."
            pageSize={5}
          />
        )}
      </main>

      {isModalOpen && (
        <AddTaskModal
          onClose={closeModal}
          onAdd={handleAddTask}
          onUpdate={handleUpdateTask}
          task={editingTask}
        />
      )}

      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={closeDetailModal}
          onEdit={openEditModal}
        />
      )}
    </div>
  )
}

export default App
