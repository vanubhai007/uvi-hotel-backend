import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

/**
 * ✅ CREATE BOOKING
 * POST /api/booking
 */
router.post("/", async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({
      message: "Booking create failed",
      error: error.message,
    });
  }
});

/**
 * ✅ GET ALL BOOKINGS (ADMIN)
 * GET /api/booking
 */
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
});

/**
 * ✅ UPDATE BOOKING STATUS
 * PATCH /api/booking/:id
 */
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["Pending", "Confirmed", "Cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json(booking);
  } catch (error) {
    res.status(500).json({
      message: "Status update failed",
      error: error.message,
    });
  }
});

// ✅ DELETE BOOKING
// DELETE /api/booking/:id

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    await Booking.findByIdAndDelete(id);

    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });
  }
});

export default router;
