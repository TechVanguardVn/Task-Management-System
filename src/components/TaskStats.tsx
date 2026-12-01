
interface DashboardStats {
  total_tasks: number
  completed_tasks: number
  in_progress_tasks: number
  pending_tasks: number
  upcoming_tasks: number
}

interface TaskStatsProps {
  stats: DashboardStats
}

function TaskStats({ stats }: TaskStatsProps) {
  const statItems = [
    {
      title: 'Tổng công việc',
      value: stats.total_tasks,
      color: 'text-[#8561ad]',
      background: 'bg-[#f0eafa]',
      accent: 'bg-[#9b7bc2]',
      icon: '▦',
    },
    {
      title: 'Đã hoàn thành',
      value: stats.completed_tasks,
      color: 'text-[#7c8f83]',
      background: 'bg-[#edf4ef]',
      accent: 'bg-[#9bb9a3]',
      icon: '✓',
    },
    {
      title: 'Đang thực hiện',
      value: stats.in_progress_tasks,
      color: 'text-[#a184ad]',
      background: 'bg-[#f5eff8]',
      accent: 'bg-[#c3a6d1]',
      icon: '◷',
    },
    {
      title: 'Chưa bắt đầu',
      value: stats.pending_tasks,
      color: 'text-[#8c80a8]',
      background: 'bg-[#f0eef8]',
      accent: 'bg-[#aaa0ce]',
      icon: '○',
    },
  ]

  return (
    <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statItems.map((stat) => (
        <div
          key={stat.title}
          className="card-hover relative overflow-hidden rounded-2xl border border-[#eee8f4] bg-white p-6 shadow-[0_3px_12px_rgba(112,77,152,0.04)]"
        >
          <div className={`absolute left-0 top-0 h-1 w-full ${stat.accent}`} />

          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-[#8b8196]">
                {stat.title}
              </p>

              <p className={`mt-3 text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
            </div>

            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-semibold ${stat.background} ${stat.color}`}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskStats
