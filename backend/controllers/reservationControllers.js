import Reservation from "../models/Reservation.js";

// Create Reservation
const createReservation = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newReservation = new Reservation({ name, email, phone, date, time, guests });
    await newReservation.save();

    res.status(201).json({ message: "Reservation created successfully", reservation: newReservation });
  } catch (error) {
    console.error("Reservation creation error:", error);
    res.status(500).json({ error: "Error creating reservation" });
  }
};

// Get All Reservations
const getAllReservation = async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json(reservations);
  } catch (error) {
    console.error("Fetching error:", error);
    res.status(500).json({ error: "Error fetching reservations" });
  }
};

// Delete Reservation
const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Reservation.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    res.status(200).json({ success: true, message: "Reservation deleted successfully" });
  } catch (error) {
    console.error("Deletion error:", error);
    res.status(500).json({ success: false, error: "Error deleting reservation" });
  }
};

export { createReservation, getAllReservation, deleteReservation };
