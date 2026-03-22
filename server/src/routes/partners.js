const express = require("express");
const AccountabilityPartner = require("../models/AccountabilityPartner");
const Nudge = require("../models/Nudge");
const User = require("../models/User");
const auth = require("../middleware/auth");
const { notifyPartnerNudge } = require("../services/notificationGenerator");

const router = express.Router();

// get current partnership for logged-in user
router.get("/mine", auth, async (req, res) => {
  try {
    const partnership = await AccountabilityPartner.findOne({
      $or: [{ user1: req.userId }, { user2: req.userId }],
    })
      .populate("user1", "name email")
      .populate("user2", "name email");

    if (!partnership) {
      return res.json({ partnership: null, partner: null });
    }

    // figure out who the partner is
    const isUser1 = partnership.user1._id.toString() === req.userId;
    const partner = isUser1 ? partnership.user2 : partnership.user1;

    res.json({ partnership, partner });
  } catch (err) {
    console.error("Get partnership error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// opt in — auto-pair with someone waiting, or create pending
router.post("/join", auth, async (req, res) => {
  try {
    // already in a partnership?
    const existing = await AccountabilityPartner.findOne({
      $or: [{ user1: req.userId }, { user2: req.userId }],
    });

    if (existing) {
      return res.status(400).json({ error: "You already have a partner or are waiting for one" });
    }

    // find someone waiting
    const pending = await AccountabilityPartner.findOne({
      status: "pending",
      user2: null,
      user1: { $ne: req.userId },
    });

    if (pending) {
      // pair up!
      pending.user2 = req.userId;
      pending.status = "active";
      await pending.save();

      const populated = await AccountabilityPartner.findById(pending._id)
        .populate("user1", "name email")
        .populate("user2", "name email");

      const partner = populated.user1;
      return res.json({ partnership: populated, partner, matched: true });
    }

    // nobody waiting — create a pending entry
    const newPartnership = await AccountabilityPartner.create({
      user1: req.userId,
      status: "pending",
    });

    const populated = await AccountabilityPartner.findById(newPartnership._id)
      .populate("user1", "name email");

    res.json({ partnership: populated, partner: null, matched: false });
  } catch (err) {
    console.error("Join partnership error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// send a nudge to partner
router.post("/nudge", auth, async (req, res) => {
  try {
    const { reaction, message } = req.body;

    const partnership = await AccountabilityPartner.findOne({
      status: "active",
      $or: [{ user1: req.userId }, { user2: req.userId }],
    }).populate("user1", "name").populate("user2", "name");

    if (!partnership) {
      return res.status(400).json({ error: "No active partnership found" });
    }

    const isUser1 = partnership.user1._id.toString() === req.userId;
    const receiverId = isUser1 ? partnership.user2._id : partnership.user1._id;
    const senderName = isUser1 ? partnership.user1.name : partnership.user2.name;

    const nudge = await Nudge.create({
      partnershipId: partnership._id,
      senderId: req.userId,
      receiverId,
      reaction,
      message: message || "",
    });

    // also fire a notification
    notifyPartnerNudge(receiverId, senderName).catch(() => {});

    res.json({ nudge });
  } catch (err) {
    console.error("Send nudge error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// get nudges received by logged-in user
router.get("/nudges", auth, async (req, res) => {
  try {
    const nudges = await Nudge.find({ receiverId: req.userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("senderId", "name");

    res.json({ nudges });
  } catch (err) {
    console.error("Get nudges error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// get nudges sent by logged-in user
router.get("/nudges/sent", auth, async (req, res) => {
  try {
    const nudges = await Nudge.find({ senderId: req.userId })
      .sort({ createdAt: -1 })
      .limit(20)
      .populate("receiverId", "name");

    res.json({ nudges });
  } catch (err) {
    console.error("Get sent nudges error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// leave partnership
router.delete("/leave", auth, async (req, res) => {
  try {
    const partnership = await AccountabilityPartner.findOneAndDelete({
      $or: [{ user1: req.userId }, { user2: req.userId }],
    });

    if (!partnership) {
      return res.status(404).json({ error: "No partnership found" });
    }

    // clean up nudges for this partnership
    await Nudge.deleteMany({ partnershipId: partnership._id });

    res.json({ success: true });
  } catch (err) {
    console.error("Leave partnership error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
