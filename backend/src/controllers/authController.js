
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../config/database')

function register(req, res) {
  try {
    const { name, email, password } = req.body

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ họ tên, email và mật khẩu.',
      })
    }

    const normalizedName = name.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Họ tên hoặc email không hợp lệ.',
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Mật khẩu phải có ít nhất 8 ký tự.',
      })
    }

    // Check existing email
    const existingUser = db
      .prepare('SELECT id FROM users WHERE email = ?')
      .get(normalizedEmail)

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email này đã được sử dụng.',
      })
    }

    // Hash password
    const passwordHash = bcrypt.hashSync(password, 12)

    // Create user
    const result = db.prepare(`
      INSERT INTO users (name, email, password_hash)
      VALUES (?, ?, ?)
    `).run(normalizedName, normalizedEmail, passwordHash)

    const user = {
      id: Number(result.lastInsertRowid),
      name: normalizedName,
      email: normalizedEmail,
    }

    // Create authentication token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    )

    return res.status(201).json({
      success: true,
      message: 'Đăng ký tài khoản thành công.',
      user,
      token,
    })
  } catch (error) {
    console.error('Register error:', error)

    return res.status(500).json({
      success: false,
      message: 'Đã xảy ra lỗi khi đăng ký tài khoản.',
    })
  }
}


function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập email và mật khẩu.',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    // Find user by email
    const user = db
      .prepare('SELECT * FROM users WHERE email = ?')
      .get(normalizedEmail)

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không chính xác.',
      })
    }

    // Verify password
    const isPasswordValid = bcrypt.compareSync(
      password,
      user.password_hash
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không chính xác.',
      })
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
    )

    return res.status(200).json({
      success: true,
      message: 'Đăng nhập thành công.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    })
  } catch (error) {
    console.error('Login error:', error)

    return res.status(500).json({
      success: false,
      message: 'Đã xảy ra lỗi khi đăng nhập.',
    })
  }
}

module.exports = { register, login }
