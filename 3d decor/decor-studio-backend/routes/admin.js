const router = require('express').Router()
const { authenticate, requireAdmin } = require('../middleware/auth')
const multer = require('multer')
const {
  getStats,
  addTemplate,
  editTemplate,
  listTemplates,
  deleteTemplate,
  listUsers,
  listSubscriptions,
  listProjects
} = require('../controllers/adminController')

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
})
const upload = multer({ storage })

router.use(authenticate, requireAdmin)
router.get('/stats', getStats)
router.get('/templates', listTemplates)
router.get('/users', listUsers)
router.get('/subscriptions', listSubscriptions)
router.get('/projects', listProjects)
router.post('/templates', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'glb', maxCount: 1 }]), addTemplate)
router.put('/templates/:id', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'glb', maxCount: 1 }]), editTemplate)
router.delete('/templates/:id', deleteTemplate)

module.exports = router

