
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
  type DragEndEvent,
} from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import type { Task, TaskStatus } from '../types/task'

interface KanbanBoardProps {
  tasks: Task[]
  onStatusChange: (id: number, status: TaskStatus) => void | Promise<void>
}

const columns: {
  id: TaskStatus
  title: string
  color: string
  accent: string
  badge: string
  icon: string
}[] = [
  {
    id: 'pending',
    title: 'Chưa bắt đầu',
    color: 'bg-[#f5f3fa]',
    accent: 'bg-[#aaa0ce]',
    badge: 'bg-white text-[#8980ad]',
    icon: '○',
  },
  {
    id: 'in_progress',
    title: 'Đang thực hiện',
    color: 'bg-[#f5eff9]',
    accent: 'bg-[#b69bd8]',
    badge: 'bg-white text-[#956eaa]',
    icon: '◷',
  },
  {
    id: 'completed',
    title: 'Hoàn thành',
    color: 'bg-[#f0f5f1]',
    accent: 'bg-[#9bb9a3]',
    badge: 'bg-white text-[#789b83]',
    icon: '✓',
  },
]

const priorityLabels = {
  low: 'Thấp',
  medium: 'Trung bình',
  high: 'Cao',
}

const priorityStyles = {
  low: 'bg-[#f0eef8] text-[#8980ad]',
  medium: 'bg-[#f5eff9] text-[#956eaa]',
  high: 'bg-[#fff0f1] text-[#c36b7d]',
}

function TaskCard({ task }: { task: Task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({ id: `task-${task.id}` })

  const style = {
    transform: CSS.Translate.toString(transform),
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`cursor-grab rounded-xl border border-[#eee8f4] bg-white p-4 shadow-[0_2px_8px_rgba(112,77,152,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9cce8] hover:shadow-md active:cursor-grabbing ${
        isDragging ? 'z-50 opacity-40 shadow-lg' : ''
      }`}
    >
      <h3 className="font-semibold text-[#493c56]">
        {task.title}
      </h3>

      {task.description && (
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#968ba1]">
          {task.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#f2edf6] pt-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}
        >
          Ưu tiên: {priorityLabels[task.priority]}
        </span>

        <span className="text-xs text-[#a398af]">
          {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString('vi-VN')}
        </span>
      </div>
    </div>
  )
}

function KanbanColumn({
  column,
  tasks,
}: {
  column: (typeof columns)[number]
  tasks: Task[]
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div
      ref={setNodeRef}
      className={`relative min-h-96 overflow-hidden rounded-2xl p-4 transition-all duration-200 ${
        column.color
      } ${
        isOver
          ? 'ring-2 ring-[#b69bd8] ring-offset-2'
          : ''
      }`}
    >
      <div className={`absolute left-0 top-0 h-1 w-full ${column.accent}`} />

      <div className="mb-4 flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <span className="text-lg text-[#8561ad]">
            {column.icon}
          </span>
          <h2 className="font-semibold text-[#554761]">
            {column.title}
          </h2>
        </div>

        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${column.badge}`}>
          {tasks.length}
        </span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {tasks.length === 0 && (
          <div className="rounded-xl border border-dashed border-[#d9cce8] bg-white/40 py-10 text-center">
            <p className="mb-2 text-2xl text-[#b69bd8]">♡</p>
            <p className="text-sm text-[#a398af]">
              Kéo công việc vào đây
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function KanbanBoard({ tasks, onStatusChange }: KanbanBoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over) return

    const taskId = Number(String(active.id).replace('task-', ''))
    const newStatus = over.id as TaskStatus

    if (!columns.some((column) => column.id === newStatus)) return

    const task = tasks.find((item) => item.id === taskId)

    if (!task || task.status === newStatus) return

    onStatusChange(taskId, newStatus)
  }

  return (
    <section className="mt-8">
      <div className="mb-5">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#f0eafa] px-3 py-1 text-xs font-semibold text-[#8561ad]">
          <span>✦</span>
          WORKSPACE
        </div>

        <h2 className="text-xl font-bold text-[#493c56]">
          Bảng Kanban
        </h2>

        <p className="mt-1 text-sm text-[#9b90a7]">
          Kéo thả công việc để thay đổi trạng thái
        </p>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              tasks={tasks.filter((task) => task.status === column.id)}
            />
          ))}
        </div>
      </DndContext>
    </section>
  )
}

export default KanbanBoard
