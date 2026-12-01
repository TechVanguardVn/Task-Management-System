
type Page = 'dashboard' | 'tasks' | 'kanban' | 'archive'

interface SidebarProps {
  activePage: Page
  onNavigate: (page: Page) => void
  onLogout: () => void
}

function Sidebar({ activePage, onNavigate, onLogout }: SidebarProps) {
  const menuItems: { id: Page; label: string; icon: string }[] = [
    { id: 'dashboard', label: 'Tổng quan', icon: '⌂' },
    { id: 'tasks', label: 'Công việc của tôi', icon: '☷' },
    { id: 'kanban', label: 'Bảng Kanban', icon: '▦' },
    { id: 'archive', label: 'Kho lưu trữ', icon: '▤' },
  ]

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#eee8f4] bg-white p-6 shadow-[4px_0_20px_rgba(112,77,152,0.03)]">
      <button
        onClick={() => onNavigate('dashboard')}
        className="mb-2 text-left text-2xl font-bold tracking-tight text-[#8561ad] hover:text-[#704d98]"
      >
        TaskFlow<span className="text-[#c4a9e2]">.</span>
      </button>

      <p className="mb-10 text-[10px] font-semibold tracking-[0.18em] text-[#aa9db8]">
        QUẢN LÝ CÔNG VIỆC
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = activePage === item.id

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-left font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-[#f0eafa] text-[#7651a5] shadow-sm'
                  : 'text-[#81768d] hover:translate-x-1 hover:bg-[#f8f6fc] hover:text-[#7651a5]'
              }`}
            >
              {isActive && (
                <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#9b7bc2]" />
              )}

              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-lg transition-colors ${
                  isActive
                    ? 'bg-white text-[#8561ad]'
                    : 'bg-[#f8f6fc] text-[#a99bb8] group-hover:bg-white group-hover:text-[#8561ad]'
                }`}
              >
                {item.icon}
              </span>

              <span className="text-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="mt-auto border-t border-[#eee8f4] pt-6">
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left font-medium text-[#a47b91] transition-all duration-200 hover:bg-[#fff3f6] hover:text-[#c05c7a]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff3f6]">
            ↪
          </span>
          <span className="text-sm">Đăng xuất</span>
        </button>
      </div>

      <p className="mt-5 text-center text-[10px] tracking-wide text-[#b9afc3]">
        Made with care ♡
      </p>
    </aside>
  )
}

export default Sidebar
