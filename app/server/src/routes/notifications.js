const express = require("express");
const Notification = require("../models/Notification");
const auth = require("../middleware/auth");
const { generateNotifications } = require("../services/notificationGenerator");

const router = express.Router();

// get all notifs for the logged-in user (supports pagination + unread filter)
router.get("/", auth, async (req, res) => {
  try {
    const { unreadOnly, limit = 20, skip = 0 } = req.query;

    const filter = { userId: req.userId };
    if (unreadOnly === "true") {
      filter.read = false;
    }

    const [notifications, total, unreadCount] = await Promise.all([
      Notification.find(filter)
        .sort({ createdAt: -1 })
        .skip(Number(skip))
        .limit(Number(limit))
        .lean(),
      Notification.countDocuments(filter),
      Notification.countDocuments({ userId: req.userId, read: false }),
    ]);

    res.json({ notifications, total, unreadCount });
  } catch (err) {
    console.error("Get notifications error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// just the unread count — used for the bell badge
router.get("/unread-count", auth, async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      userId: req.userId,
      read: false,
    });
    res.json({ count });
  } catch (err) {
    console.error("Unread count error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// trigger the generator to check user activity and make new notifs
router.post("/generate", auth, async (req, res) => {
  try {
    const created = await generateNotifications(req.userId);
    res.json({ generated: created.length, notifications: created });
  } catch (err) {
    console.error("Generate notifications error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// mark everything as read at once
router.patch("/read-all", auth, async (req, res) => {
  try {
    const result = await Notification.updateMany(
      { userId: req.userId, read: false },
      { read: true }
    );
    res.json({ success: true, modifiedCount: result.modifiedCount });
  } catch (err) {
    console.error("Read all error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// mark one notification as read
router.patch("/:id/read", auth, async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { read: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    res.json({ success: true, notification });
  } catch (err) {
    console.error("Mark read error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// dismiss (delete) a single notification
router.delete("/:id", auth, async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!notification) {
      return res.status(404).json({ error: "Notification not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Delete notification error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
