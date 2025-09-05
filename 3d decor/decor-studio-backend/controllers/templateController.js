const Template = require("../models/Template");
const User = require("../models/User");

exports.getAll = async (req, res) => {
  try {
    const { category, size, theme, colorScheme } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (size) filter.size = size;
    if (theme) filter.theme = theme;
    if (colorScheme) filter.colorScheme = colorScheme;
    const list = await Template.find(filter);
    res.json(list);
  } catch {
    res.status(500).send("Server error");
  }
};

exports.getById = async (req, res) => {
  try {
    const tpl = await Template.findById(req.params.id);
    res.json(tpl);
  } catch {
    res.status(500).send("Server error");
  }
};

exports.useTemplate = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Check if user has subscription or is in trial
    if (user.subscription.plan) {
      // Paid user - check remaining uses
      if (user.subscription.usesRemaining <= 0)
        return res.status(403).json({ message: "No uses remaining" });
      user.subscription.usesRemaining -= 1;
      await user.save();
    } else {
      // Trial user - check trial usage
      const trialUses = user.trialUses || 0;
      if (trialUses >= 5) {
        return res.status(403).json({ message: "Trial limit reached. Please subscribe to continue." });
      }
      user.trialUses = trialUses + 1;
      await user.save();
    }
    
    const tpl = await Template.findByIdAndUpdate(
      req.params.id,
      { $inc: { timesUsed: 1 } },
      { new: true }
    );
    
    res.json({
      message: "Template used",
      usesRemaining: user.subscription.plan
        ? user.subscription.usesRemaining
        : (5 - (user.trialUses || 0)),
      timesUsed: tpl.timesUsed
    });
  } catch {
    res.status(500).send("Server error");
  }
};

