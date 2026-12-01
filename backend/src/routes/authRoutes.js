
const express = require('express')
const router = express.Router()

const { register, login } = require('../controllers/authController')
const authMiddleware = require('../middleware/authMiddleware')

router.post('/register', register)
router.post('/login', login)

// Protected route: check current user
router.get('/me', authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Xác thực thành công.',
    user: req.user,
  })
})

module.exports = router
