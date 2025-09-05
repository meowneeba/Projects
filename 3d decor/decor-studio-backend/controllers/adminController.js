const Template = require('../models/Template')
const User = require('../models/User')
const Subscription = require('../models/Subscription')
const Project = require('../models/Project')

exports.getStats = async (req, res) => {
  try {
    const filterUsers = { role: 'user' }
    const totalSales = await User.countDocuments({ ...filterUsers, 'subscription.plan': { $exists: true } })
    const activeUsers = await User.countDocuments({
      ...filterUsers,
      $or: [
        { 'subscription.endDate': { $gt: Date.now() } },
        { subscription: { $exists: false } }
      ]
    })
    const templates = await Template.find()
    const totalUses = templates.reduce((s, t) => s + t.timesUsed, 0)
    const totalProjects = await Project.countDocuments()
    const totalRevenue = await Subscription.aggregate([
      { $match: { status: 'active' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
    const monthlyRevenue = await Subscription.aggregate([
      { 
        $match: { 
          status: 'active',
          createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
        } 
      },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
    
    res.json({ 
      totalSales, 
      totalUses, 
      activeUsers, 
      totalProjects,
      totalRevenue: totalRevenue[0]?.total || 0,
      monthlyRevenue: monthlyRevenue[0]?.total || 0
    })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.addTemplate = async (req, res) => {
  try {
    const { title, description, size, category, theme, colorScheme, width, height, depth } = req.body
    const imagePath = req.files.image ? req.files.image[0].path : ''
    const glbPath = req.files.glb ? req.files.glb[0].path : ''
    const tpl = new Template({
      title,
      description,
      size,
      category,
      theme,
      colorScheme,
      dimensions: { width: +width, height: +height, depth: +depth },
      imagePath,
      glbPath
    })
    await tpl.save()
    res.json(tpl)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.editTemplate = async (req, res) => {
  try {
    const update = { ...req.body }
    if (req.files.image) update.imagePath = req.files.image[0].path
    if (req.files.glb)   update.glbPath   = req.files.glb[0].path
    if (req.body.width || req.body.height || req.body.depth) {
      update.dimensions = {
        width: +req.body.width,
        height: +req.body.height,
        depth: +req.body.depth
      }
    }
    const tpl = await Template.findByIdAndUpdate(req.params.id, update, { new: true })
    res.json(tpl)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.listTemplates = async (req, res) => {
  try {
    const tpls = await Template.find()
    res.json(tpls)
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.deleteTemplate = async (req, res) => {
  try {
    await Template.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted' })
  } catch {
    res.status(500).json({ message: 'Server error' })
  }
}

exports.listSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(subscriptions)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

exports.listUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' })
      .select('-password')
      .sort({ createdAt: -1 })
    res.json(users)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

exports.listProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate('userId', 'name email')
      .populate('templateId', 'title imagePath category size theme')
      .sort({ lastAccessed: -1 })
    res.json(projects)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

