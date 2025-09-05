const router = require('express').Router()
const { authenticate } = require('../middleware/auth')
const { subscribe, getMySubscription } = require('../controllers/subscriptionController')

router.post('/', authenticate, subscribe)
router.get('/me', authenticate, getMySubscription)

module.exports = router

