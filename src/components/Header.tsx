
interface HeaderProps {
  searchTerm: string
  onSearchChange: (value: string) => void
}

function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-5">
      <div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#f0eafa] px-3 py-1 text-xs font-semibold text-[#8561ad]">
          <span>✦</span>
          <span>WORKSPACE</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-[#493c56]">
          Tổng quan
        </h1>

        <p className="mt-1 text-sm text-[#9b90a7]">
          Quản lý và theo dõi công việc của bạn
        </p>
      </div>

      <div className="w-full max-w-sm">
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[#aa9abb]">
            ⌕
          </span>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm công việc..."
            className="w-full rounded-xl border border-[#eee8f4] bg-white py-3 pl-11 pr-4 text-sm text-[#493c56] shadow-[0_2px_8px_rgba(112,77,152,0.03)] outline-none transition-all duration-200 placeholder:text-[#b5aabd] hover:border-[#d9cce8] focus:border-[#b69bd8] focus:ring-4 focus:ring-[#e4d8f2]/50"
          />
        </div>
      </div>
    </header>
  )
}

export default Header
