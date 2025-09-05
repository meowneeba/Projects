const router = require('express').Router()
const {
  register,
  login,
  getMe,
  updateProfile
} = require('../controllers/authController')
const { authenticate } = require('../middleware/auth')
const upload = require('../middleware/upload')

router.post('/signup', register)
router.post('/login', login)
router.get('/me', authenticate, getMe)
router.put('/me', authenticate, upload.single('profileImage'), updateProfile)

module.exports = router

