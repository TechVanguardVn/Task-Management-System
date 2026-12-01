
import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Task, TaskPriority, TaskStatus } from '../types/task'

interface AddTaskModalProps {
  onClose: () => void
  onAdd: (task: Task) => void
  onUpdate: (task: Task) => void
  task?: Task | null
}

function AddTaskModal({ onClose, onAdd, onUpdate, task }: AddTaskModalProps) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [dueDate, setDueDate] = useState(task?.dueDate ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium')
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? 'pending')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const taskData: Task = {
      id: task?.id ?? Date.now(),
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      status,
    }

    if (task) {
      onUpdate(taskData)
    } else {
      onAdd(taskData)
    }

    onClose()
  }

  const isEditing = Boolean(task)

  const inputClass =
    'w-full rounded-xl border border-[#eee8f4] bg-[#fdfcff] px-4 py-3 text-sm text-[#493c56] outline-none transition-all duration-200 placeholder:text-[#b5aabd] hover:border-[#d9cce8] focus:border-[#b69bd8] focus:bg-white focus:ring-4 focus:ring-[#e4d8f2]/50'

  const labelClass = 'mb-2 block text-sm font-semibold text-[#685b75]'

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
                TASK MANAGER
              </div>

              <h2 className="text-xl font-bold text-[#493c56]">
                {isEditing ? 'Chỉnh sửa công việc' : 'Thêm công việc mới'}
              </h2>

              <p className="mt-1 text-sm text-[#a398af]">
                {isEditing
                  ? 'Cập nhật thông tin công việc của bạn'
                  : 'Hãy tạo một công việc mới nhé'}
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

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          <div>
            <label className={labelClass}>Tên công việc</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tên công việc..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Mô tả</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả nội dung công việc..."
              rows={3}
              className={`${inputClass} resize-none`}
            />
          </div>

          <div>
            <label className={labelClass}>Hạn hoàn thành</label>
            <input
              required
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Mức ưu tiên</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className={inputClass}
              >
                <option value="low">Thấp</option>
                <option value="medium">Trung bình</option>
                <option value="high">Cao</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Trạng thái</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className={inputClass}
              >
                <option value="pending">Chưa bắt đầu</option>
                <option value="in_progress">Đang thực hiện</option>
                <option value="completed">Đã hoàn thành</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#f1ebf6] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#e8e0ef] px-5 py-2.5 text-sm font-semibold text-[#81758d] transition-all hover:border-[#d0bce8] hover:bg-[#faf8fd] hover:text-[#704d98]"
            >
              Hủy
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#8561ad] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#704d98] hover:shadow-md"
            >
              {isEditing ? 'Lưu thay đổi' : '＋ Thêm công việc'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddTaskModal
