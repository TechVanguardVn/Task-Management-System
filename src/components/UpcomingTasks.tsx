
import type { Task } from '../types/task'

interface UpcomingTasksProps {
  tasks: Task[]
}

function UpcomingTasks({ tasks }: UpcomingTasksProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const nextWeek = new Date(today)
  nextWeek.setDate(today.getDate() + 7)

  const upcomingTasks = tasks
    .filter((task) => {
      if (task.status === 'completed' || !task.dueDate) {
        return false
      }

      const [year, month, day] = task.dueDate.split('-').map(Number)
      const dueDate = new Date(year, month - 1, day)

      return dueDate <= nextWeek
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  function getDeadlineLabel(dueDate: string) {
    const [year, month, day] = dueDate.split('-').map(Number)
    const date = new Date(year, month - 1, day)

    const diff = Math.round(
      (date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (diff < 0) return `Quá hạn ${Math.abs(diff)} ngày`
    if (diff === 0) return 'Hạn hôm nay'
    if (diff === 1) return 'Còn 1 ngày'

    return `Còn ${diff} ngày`
  }

  function formatDate(value: string) {
    const [year, month, day] = value.split('-')
    return `${day}/${month}/${year}`
  }

  return (
    <div className="card-hover mb-6 rounded-2xl border border-[#eee8f4] bg-white p-6 shadow-[0_3px_12px_rgba(112,77,152,0.04)]">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#493c56]">
            Công việc sắp đến hạn
          </h3>
          <p className="mt-1 text-sm text-[#a398af]">
            Những việc cần bạn chú ý trong 7 ngày tới
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0eafa] text-xl text-[#8561ad]">
          ◷
        </div>
      </div>

      <div className="space-y-3">
        {upcomingTasks.map((task) => {
          const deadlineLabel = getDeadlineLabel(task.dueDate)
          const isOverdue = deadlineLabel.startsWith('Quá hạn')
          const isToday = deadlineLabel === 'Hạn hôm nay'

          return (
            <div
              key={task.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-transparent bg-[#faf9fc] p-4 transition-all duration-200 hover:border-[#e4d8f2] hover:bg-[#f7f3fb]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isOverdue
                      ? 'bg-red-50 text-red-500'
                      : isToday
                        ? 'bg-[#f5eafa] text-[#a16cb7]'
                        : 'bg-[#f0eafa] text-[#8561ad]'
                  }`}
                >
                  {isOverdue ? '!' : '◷'}
                </div>

                <div className="min-w-0">
                  <h4 className="truncate font-semibold text-[#493c56]">
                    {task.title}
                  </h4>

                  <p className="mt-1 text-xs text-[#a398af]">
                    Hạn hoàn thành: {formatDate(task.dueDate)}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                  isOverdue
                    ? 'bg-red-50 text-red-600'
                    : isToday
                      ? 'bg-[#f5eafa] text-[#9b65b0]'
                      : 'bg-[#f0eafa] text-[#8561ad]'
                }`}
              >
                {deadlineLabel}
              </span>
            </div>
          )
        })}

        {upcomingTasks.length === 0 && (
          <div className="rounded-xl bg-[#faf9fc] py-9 text-center">
            <div className="mb-2 text-3xl text-[#b69bd8]">♡</div>
            <p className="font-medium text-[#756783]">
              Không có công việc nào sắp đến hạn
            </p>
            <p className="mt-1 text-sm text-[#a398af]">
              Bạn đang có một khoảng thời gian khá thoải mái đấy!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UpcomingTasks
