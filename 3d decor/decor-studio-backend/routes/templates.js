// routes/templates.js
const router = require('express').Router()
const { authenticate } = require('../middleware/auth')
const { getAll, getById, useTemplate } = require('../controllers/templateController')

router.get('/', getAll)
router.get('/:id', getById)
router.post('/:id/use', authenticate, useTemplate)

module.exports = router

