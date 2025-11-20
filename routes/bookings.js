const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { authenticateToken } = require("../middleware/auth");

// Get all bookings for current user (requires auth)
router.get("/me", authenticateToken, async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.user._id.toString(),
    }).sort({
      createdAt: -1,
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all bookings for a user
router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get a specific booking
router.get("/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new booking (requires auth)
router.post("/", authenticateToken, async (req, res) => {
  try {
    const booking = new Booking({
      ...req.body,
      userId: req.user._id.toString(),
    });
    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update a booking (requires auth)
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Check if user owns the booking
    if (booking.userId !== req.user._id.toString()) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );
    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete a booking (requires auth)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    // Check if user owns the booking
    if (booking.userId !== req.user._id.toString()) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
