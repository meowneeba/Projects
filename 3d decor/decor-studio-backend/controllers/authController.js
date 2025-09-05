const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const fs = require('fs')
const path = require('path')

exports.register = async (req, res) => {
  const { name, email, password } = req.body
  try {
    let user = await User.findOne({ email })
    if (user) return res.status(400).json({ message: 'User already exists' })
    const salt = await bcrypt.genSalt(10)
    const hashed = await bcrypt.hash(password, salt)
    user = new User({ name, email, password: hashed })
    await user.save()
    const payload = { user: { id: user.id, role: user.role } }
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err
      res.json({ token })
    })
        } catch (err) {
        console.error('Signup error:', err.message);
        res.status(500).send('Server error');
        }
}

exports.login = async (req, res) => {
  const { email, password } = req.body
  try {
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials' })
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' })
    const now = Date.now()
    let access = true
    if (!user.subscription.plan) {
      const trialEnd = user.trialStarts.getTime() + 5 * 24 * 60 * 60 * 1000
      if (now > trialEnd) access = false
    }
    if (!access) return res.status(403).json({ message: 'Trial expired. Please subscribe.' })
    const payload = { user: { id: user.id, role: user.role } }
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' }, (err, token) => {
      if (err) throw err
      res.json({ token, user })
    })
  } catch {
    res.status(500).send('Server error')
  }
}

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    res.json(user)
  } catch {
    res.status(500).send('Server error')
  }
}

exports.updateProfile = async (req, res) => {
  const { name, email, password } = req.body
  try {
    const user = await User.findById(req.user.id)
    
    // Handle profile image upload
    if (req.file) {
      // Delete old profile image if it exists
      if (user.profileImage) {
        const oldImagePath = path.join(__dirname, '..', 'uploads', path.basename(user.profileImage))
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath)
        }
      }
      
      // Set new profile image URL
      user.profileImage = `/uploads/${req.file.filename}`
    }
    
    if (name) user.name = name
    if (email) user.email = email
    if (password) {
      const salt = await bcrypt.genSalt(10)
      user.password = await bcrypt.hash(password, salt)
    }
    
    await user.save()
    
    // Return updated user data without password
    const updatedUser = await User.findById(req.user.id).select('-password')
    res.json(updatedUser)
  } catch (error) {
    console.error('Profile update error:', error)
    res.status(500).send('Server error')
  }
}
