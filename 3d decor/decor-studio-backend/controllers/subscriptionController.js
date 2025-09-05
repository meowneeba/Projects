const Subscription = require('../models/Subscription')
const User = require('../models/User')

exports.subscribe = async (req, res) => {
  try {
    const { plan, address, paymentInfo } = req.body
    if (!['weekly','monthly','yearly'].includes(plan)) {
      return res.status(400).json({ message: 'Invalid plan' })
    }
    const planConfig = {
      weekly:  { days: 7,   uses: 50  },
      monthly: { days: 30,  uses: 200 },
      yearly:  { days: 365, uses: 1000 }
    }[plan]
    const start = new Date()
    const end   = new Date(start.getTime() + planConfig.days * 86400000)
    const sub = new Subscription({
      user:        req.user.id,
      plan,
      startDate:   start,
      endDate:     end,
      address,
      paymentInfo
    })
    await sub.save()
    const user = await User.findById(req.user.id)
    user.subscription = {
      plan,
      startDate:     start,
      endDate:       end,
      usesRemaining: planConfig.uses
    }
    await user.save()
    res.json({ subscription: sub })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

exports.getMySubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('subscription')
    res.json({ subscription: user.subscription })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
}

