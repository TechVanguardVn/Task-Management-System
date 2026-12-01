
import { useState } from 'react'

interface RegisterProps {
  onRegister: (name: string, email: string, password: string) => void
  onShowLogin: () => void
}

function Register({ onRegister, onShowLogin }: RegisterProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onRegister(name, email, password)
  }

  const inputClass =
    'w-full rounded-xl border border-[#eee8f4] bg-[#fdfcff] px-4 py-3 text-sm text-[#493c56] outline-none transition-all duration-200 placeholder:text-[#b5aabd] hover:border-[#d9cce8] focus:border-[#b69bd8] focus:bg-white focus:ring-4 focus:ring-[#e4d8f2]/50'

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f6fc] px-4 py-10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#e4d8f2]/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#f0eafa] blur-3xl" />

      <div className="animate-fade-in relative w-full max-w-md overflow-hidden rounded-3xl border border-[#eee8f4] bg-white p-8 shadow-[0_20px_60px_rgba(112,77,152,0.10)] sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0eafa] text-3xl text-[#8561ad] shadow-sm">
            ♡
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#493c56]">
            Tạo tài khoản
          </h1>

          <p className="mt-2 text-sm text-[#a398af]">
            Đăng ký để bắt đầu quản lý công việc
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#685b75]">
              Họ và tên
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Nhập họ và tên"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#685b75]">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Nhập email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#685b75]">
              Mật khẩu
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Ít nhất 8 ký tự"
              minLength={8}
              required
              className={inputClass}
            />
            <p className="mt-2 text-xs text-[#a398af]">
              Mật khẩu cần có ít nhất 8 ký tự
            </p>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#8561ad] py-3 font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#704d98] hover:shadow-md"
          >
            Đăng ký
          </button>
        </form>

        <div className="my-6 border-t border-[#f1ebf6]" />

        <p className="text-center text-sm text-[#968ba1]">
          Đã có tài khoản?{' '}
          <button
            type="button"
            onClick={onShowLogin}
            className="font-semibold text-[#8561ad] transition-colors hover:text-[#704d98] hover:underline"
          >
            Đăng nhập
          </button>
        </p>

        <p className="mt-8 text-center text-xs text-[#b5aabd]">
          Made with care ♡
        </p>
      </div>
    </div>
  )
}

export default Register
