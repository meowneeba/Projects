const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  email:   { type: String, required: true, unique: true },
  password:{ type: String, required: true },
  profileImage: { type: String, default: null },
  role:    { type: String, enum: ['user','admin'], default: 'user' },
  trialStarts: { type: Date, default: Date.now },
  trialUses: { type: Number, default: 0 },
  subscription: {
    plan: {
      type: String,
      enum: ['weekly','monthly','yearly']
    },
    startDate:    Date,
    endDate:      Date,
    usesRemaining:Number
  }
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)

