import express from "express";
import mongoose from "mongoose";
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
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Booking create failed",
        error: error.message,
      });
    }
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

// ✅ DELETE BOOKING
// DELETE /api/booking/:id

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid booking id" });
    }

    const deleted = await Booking.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });
  }
});

export default router;
