// middleware/auth.js
const jwt = require('jsonwebtoken')
const secret = process.env.JWT_SECRET

exports.authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1]
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' })
  try {
    const decoded = jwt.verify(token, secret)
    req.user = decoded.user
    next()
  } catch {
    res.status(401).json({ message: 'Token is not valid' })
  }
}

exports.requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin resource. Access denied.' })
  next()
}

