require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const User = require('./models/User')

async function run() {
  await mongoose.connect(process.env.MONGO_URI)
  const hashed = await bcrypt.hash('Test12345', 10)
  const admin = new User({
    name: 'Site Admin',
    email: 'admin@gmail.com',
    password: hashed,
    role: 'admin'
  })
  await admin.save()
  console.log('Admin created!')
  process.exit(0)
}

run().catch(err=>{
  console.error(err)
  process.exit(1)
})

