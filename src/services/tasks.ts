
import { apiRequest } from './api'
import type { Task, TaskPriority, TaskStatus } from '../types/task'

export interface DashboardStats {
  total_tasks: number
  completed_tasks: number
  in_progress_tasks: number
  pending_tasks: number
  upcoming_tasks: number
}

// Data format received from Backend
interface BackendTask {
  id: number
  title: string
  description: string
  due_date: string
  priority: 'LOW' | 'MEDIUM' | 'HIGH'
  status: 'TODO' | 'IN_PROGRESS' | 'DONE'
  user_id: number
  created_at: string
  updated_at: string
}

// Data format sent to Backend
interface TaskPayload {
  title: string
  description: string
  due_date: string
  priority: string
  status: string
}

// Convert Backend task to Frontend task
function mapTask(task: BackendTask): Task {
  const statusMap: Record<string, TaskStatus> = {
    TODO: 'pending',
    IN_PROGRESS: 'in_progress',
    DONE: 'completed',
  }

  const priorityMap: Record<string, TaskPriority> = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
  }

  return {
  id: task.id,
  title: task.title,
  description: task.description || '',
  dueDate: task.due_date,
  createdAt: task.created_at,
  priority: priorityMap[task.priority],
  status: statusMap[task.status],
  }
}

// Convert Frontend task to Backend format
function mapTaskPayload(task: Task): TaskPayload {
  const statusMap: Record<TaskStatus, string> = {
    pending: 'TODO',
    in_progress: 'IN_PROGRESS',
    completed: 'DONE',
  }

  const priorityMap: Record<TaskPriority, string> = {
    low: 'LOW',
    medium: 'MEDIUM',
    high: 'HIGH',
  }

  return {
    title: task.title,
    description: task.description,
    due_date: task.dueDate,
    priority: priorityMap[task.priority],
    status: statusMap[task.status],
  }
}

// Get tasks with search and filters
export async function getTasks(
  token: string,
  filters?: {
    search?: string
    status?: TaskStatus | 'all'
    priority?: TaskPriority | 'all'
  }
): Promise<Task[]> {
  const params = new URLSearchParams()

  if (filters?.search?.trim()) {
    params.set('search', filters.search.trim())
  }

  const statusMap: Record<TaskStatus, string> = {
    pending: 'TODO',
    in_progress: 'IN_PROGRESS',
    completed: 'DONE',
  }

  const priorityMap: Record<TaskPriority, string> = {
    low: 'LOW',
    medium: 'MEDIUM',
    high: 'HIGH',
  }

  if (filters?.status && filters.status !== 'all') {
    params.set('status', statusMap[filters.status])
  }

  if (filters?.priority && filters.priority !== 'all') {
    params.set('priority', priorityMap[filters.priority])
  }

  const query = params.toString()
  const endpoint = query ? `/tasks?${query}` : '/tasks'

  const response = await apiRequest<{
    success: boolean
    tasks: BackendTask[]
  }>(endpoint, {}, token)

  return response.tasks.map(mapTask)
}

// Get dashboard statistics
export async function getDashboardStats(
  token: string
): Promise<DashboardStats> {
  const response = await apiRequest<{
    success: boolean
    stats: DashboardStats
  }>('/tasks/dashboard/stats', {}, token)

  return response.stats
}

// Create a task
export async function createTask(
  task: Task,
  token: string
): Promise<Task> {
  const response = await apiRequest<{
    success: boolean
    task: BackendTask
  }>('/tasks', {
    method: 'POST',
    body: JSON.stringify(mapTaskPayload(task)),
  }, token)

  return mapTask(response.task)
}

// Update a task
export async function updateTask(
  task: Task,
  token: string
): Promise<Task> {
  const response = await apiRequest<{
    success: boolean
    task: BackendTask
  }>(`/tasks/${task.id}`, {
    method: 'PUT',
    body: JSON.stringify(mapTaskPayload(task)),
  }, token)

  return mapTask(response.task)
}

// Delete a task
export async function deleteTask(
  id: number,
  token: string
) {
  return apiRequest<{
    success: boolean
    message: string
  }>(`/tasks/${id}`, {
    method: 'DELETE',
  }, token)
}
