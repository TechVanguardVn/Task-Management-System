
import { useState } from 'react'
import type { Task, TaskPriority, TaskStatus } from '../types/task'

interface TaskListProps {
  tasks: Task[]
  onDelete: (id: number) => void
  onEdit: (task: Task) => void
  onView: (task: Task) => void
  statusFilter: TaskStatus | 'all'
  priorityFilter: TaskPriority | 'all'
  onStatusChange: (value: TaskStatus | 'all') => void
  onPriorityChange: (value: TaskPriority | 'all') => void
  showStatusFilter?: boolean
  showPriorityFilter?: boolean
  showActions?: boolean
  title?: string
  emptyMessage?: string
  pageSize?: number
}

const priorityLabels = {
  high: 'Cao',
  medium: 'Trung bình',
  low: 'Thấp',
}

const statusLabels = {
  pending: 'Chưa bắt đầu',
  in_progress: 'Đang thực hiện',
  completed: 'Đã hoàn thành',
}

const priorityStyles = {
  high: 'bg-[#fff0f1] text-[#c36b7d]',
  medium: 'bg-[#f5eff9] text-[#9a79ad]',
  low: 'bg-[#f0eef8] text-[#8980ad]',
}

const statusStyles = {
  pending: 'bg-[#f0eef8] text-[#8980ad]',
  in_progress: 'bg-[#f5eff9] text-[#956eaa]',
  completed: 'bg-[#edf4ef] text-[#789b83]',
}

function TaskList({
  tasks,
  onDelete,
  onEdit,
  onView,
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
  showStatusFilter = true,
  showPriorityFilter = true,
  showActions = true,
  title = 'Danh sách công việc',
  emptyMessage = 'Không tìm thấy công việc phù hợp.',
  pageSize = 5,
}: TaskListProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(tasks.length / pageSize))

  // Đảm bảo trang hiện tại luôn hợp lệ khi số lượng công việc thay đổi
  const safeCurrentPage = Math.min(currentPage, totalPages)

  const startIndex = (safeCurrentPage - 1) * pageSize
  const currentTasks = tasks.slice(startIndex, startIndex + pageSize)

  function formatDate(value: string) {
    const [year, month, day] = value.split('-')
    return `${day}/${month}/${year}`
  }

  return (
    <div className="card-hover rounded-2xl border border-[#eee8f4] bg-white p-6 shadow-[0_3px_12px_rgba(112,77,152,0.04)]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#493c56]">
            {title}
          </h3>
          <p className="mt-1 text-sm text-[#a398af]">
            {tasks.length} công việc
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {showStatusFilter && (
            <select
              value={statusFilter}
              onChange={(e) => {
                onStatusChange(e.target.value as TaskStatus | 'all')
                setCurrentPage(1)
              }}
              className="rounded-xl border border-[#e9e1f0] bg-[#faf9fc] px-3 py-2 text-sm text-[#756783] outline-none transition-colors hover:border-[#cdbbe0] focus:border-[#b69bd8] focus:ring-2 focus:ring-[#e4d8f2]"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chưa bắt đầu</option>
              <option value="in_progress">Đang thực hiện</option>
              <option value="completed">Đã hoàn thành</option>
            </select>
          )}

          {showPriorityFilter && (
            <select
              value={priorityFilter}
              onChange={(e) => {
                onPriorityChange(e.target.value as TaskPriority | 'all')
                setCurrentPage(1)
              }}
              className="rounded-xl border border-[#e9e1f0] bg-[#faf9fc] px-3 py-2 text-sm text-[#756783] outline-none transition-colors hover:border-[#cdbbe0] focus:border-[#b69bd8] focus:ring-2 focus:ring-[#e4d8f2]"
            >
              <option value="all">Tất cả ưu tiên</option>
              <option value="low">Thấp</option>
              <option value="medium">Trung bình</option>
              <option value="high">Cao</option>
            </select>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {currentTasks.map((task) => (
          <div
            key={task.id}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-xl border border-transparent bg-[#faf9fc] p-4 transition-all duration-200 hover:border-[#e4d8f2] hover:bg-[#f7f3fb]"
          >
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-[#493c56] transition-colors group-hover:text-[#8561ad]">
                {task.title}
              </h4>

              <p className="mt-1 text-sm text-[#a398af]">
                Hạn hoàn thành: {formatDate(task.dueDate)}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${priorityStyles[task.priority]}`}
              >
                Ưu tiên: {priorityLabels[task.priority]}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[task.status]}`}
              >
                {statusLabels[task.status]}
              </span>

              <button
                onClick={() => onView(task)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#8561ad] transition-colors hover:bg-[#eee5f7] hover:text-[#704d98]"
              >
                Chi tiết
              </button>

              {showActions && (
                <>
                  {task.status !== 'completed' && (
                    <button
                      onClick={() => onEdit(task)}
                      className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#8d78aa] transition-colors hover:bg-[#eee5f7] hover:text-[#704d98]"
                    >
                      Sửa
                    </button>
                  )}

                  <button
                    onClick={() => onDelete(task.id)}
                    className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#c07889] transition-colors hover:bg-[#fff0f1] hover:text-[#b34f68]"
                  >
                    Xóa
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="rounded-xl bg-[#faf9fc] py-10 text-center">
            <p className="mb-2 text-3xl text-[#b69bd8]">♡</p>
            <p className="text-sm text-[#9b90a7]">
              {emptyMessage}
            </p>
          </div>
        )}
      </div>

      {tasks.length > 0 && totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eee8f4] pt-5">
          <p className="text-sm text-[#a398af]">
            Hiển thị {startIndex + 1}–{Math.min(startIndex + pageSize, tasks.length)} trong tổng số {tasks.length} công việc
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, safeCurrentPage - 1))}
              disabled={safeCurrentPage === 1}
              className="rounded-lg border border-[#e9e1f0] px-3 py-2 text-sm text-[#81768d] transition-colors hover:bg-[#f5f0fa] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Trước
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition-all ${
                  safeCurrentPage === page
                    ? 'bg-[#8561ad] text-white shadow-sm shadow-[#8561ad]/20'
                    : 'border border-[#e9e1f0] text-[#81768d] hover:border-[#cdbbe0] hover:bg-[#f5f0fa] hover:text-[#7651a5]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1))}
              disabled={safeCurrentPage === totalPages}
              className="rounded-lg border border-[#e9e1f0] px-3 py-2 text-sm text-[#81768d] transition-colors hover:bg-[#f5f0fa] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sau
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default TaskList
