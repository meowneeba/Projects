// server.js
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const { authenticate, requireAdmin } = require('./middleware/auth')
const authRoutes = require('./routes/auth')
const templateRoutes = require('./routes/templates')
const subscriptionRoutes = require('./routes/subscriptions')
const projectRoutes = require('./routes/projects')
const adminRoutes = require('./routes/admin')

const app = express()
connectDB()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

app.use('/api/auth', authRoutes)
app.use('/api/templates', authenticate, templateRoutes)
app.use('/api/subscriptions', authenticate, subscriptionRoutes)
app.use('/api/projects', authenticate, projectRoutes)
app.use('/api/admin', authenticate, requireAdmin, adminRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

