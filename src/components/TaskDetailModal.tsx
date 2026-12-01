
import type { Task } from '../types/task'

interface TaskDetailModalProps {
  task: Task
  onClose: () => void
  onEdit: (task: Task) => void
}

const priorityLabels = {
  high: 'Cao',
  medium: 'Trung bình',
  low: 'Thấp',
}

const priorityStyles = {
  high: 'bg-[#fff0f1] text-[#c36b7d]',
  medium: 'bg-[#f5eff9] text-[#956eaa]',
  low: 'bg-[#f0eef8] text-[#8980ad]',
}

const statusLabels = {
  pending: 'Chưa bắt đầu',
  in_progress: 'Đang thực hiện',
  completed: 'Đã hoàn thành',
}

const statusStyles = {
  pending: 'bg-[#f0eef8] text-[#8980ad]',
  in_progress: 'bg-[#f5eff9] text-[#956eaa]',
  completed: 'bg-[#edf5ef] text-[#71967b]',
}

function formatDate(value?: string) {
  if (!value) return 'Không có thông tin'

  const datePart = value.includes('T')
    ? value.split('T')[0]
    : value.split(' ')[0]

  const [year, month, day] = datePart.split('-')

  if (!year || !month || !day) return value

  return `${day}/${month}/${year}`
}

function TaskDetailModal({
  task,
  onClose,
  onEdit,
}: TaskDetailModalProps) {
  function handleEdit() {
    onEdit(task)
    onClose()
  }

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#30243b]/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#eee8f4] bg-white shadow-[0_20px_60px_rgba(53,45,64,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-[#f1ebf6] bg-gradient-to-r from-[#faf8fd] to-white px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#f0eafa] px-3 py-1 text-xs font-semibold text-[#8561ad]">
                <span>✦</span>
                TASK DETAILS
              </div>

              <h2 className="text-xl font-bold text-[#493c56]">
                Chi tiết công việc
              </h2>

              <p className="mt-1 text-sm text-[#a398af]">
                Thông tin và tiến độ công việc
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="flex h-9 w-9 items-center justify-center rounded-full text-2xl text-[#a398af] transition-colors hover:bg-[#f3eef8] hover:text-[#8561ad]"
            >
              &times;
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
              Tên công việc
            </p>

            <h3 className="text-lg font-bold leading-relaxed text-[#493c56]">
              {task.title}
            </h3>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
              Mô tả
            </p>

            <div className="min-h-20 whitespace-pre-wrap rounded-xl border border-[#f1ebf6] bg-[#faf8fd] p-4 text-sm leading-relaxed text-[#71657e]">
              {task.description?.trim() || 'Chưa có mô tả cho công việc này.'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#f1ebf6] p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
                Trạng thái
              </p>

              <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[task.status]}`}>
                {statusLabels[task.status]}
              </span>
            </div>

            <div className="rounded-xl border border-[#f1ebf6] p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
                Mức ưu tiên
              </p>

              <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${priorityStyles[task.priority]}`}>
                {priorityLabels[task.priority]}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
                Ngày tạo
              </p>

              <p className="text-sm font-semibold text-[#685b75]">
                {formatDate(task.createdAt)}
              </p>
            </div>

            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#a398af]">
                Hạn hoàn thành
              </p>

              <p className="text-sm font-semibold text-[#685b75]">
                {formatDate(task.dueDate)}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-[#f1ebf6] px-6 py-5">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#e8e0ef] px-5 py-2.5 text-sm font-semibold text-[#81758d] transition-all hover:border-[#d0bce8] hover:bg-[#faf8fd] hover:text-[#704d98]"
          >
            Đóng
          </button>

          {task.status !== 'completed' && (
            <button
              onClick={handleEdit}
              className="rounded-xl bg-[#8561ad] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#704d98] hover:shadow-md"
            >
              Chỉnh sửa
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskDetailModal
