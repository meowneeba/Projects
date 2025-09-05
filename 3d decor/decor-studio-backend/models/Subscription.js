const mongoose = require('mongoose')
const subscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plan: { type: String, enum: ['weekly','monthly','yearly'], required: true },
  startDate: { type: Date, default: Date.now },
  endDate: Date,
  address: String,
  paymentInfo: {
    cardNumber: String,
    expiry: String,
    cvv: String
  }
}, { timestamps: true })
module.exports = mongoose.model('Subscription', subscriptionSchema)
