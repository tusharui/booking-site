import express from 'express';
import {
  createReservation,
  getAllReservation,
  deleteReservation
} from '../controllers/reservationControllers.js';

const router = express.Router();

// POST /api/reservations/create
router.post('/create', createReservation);

// GET /api/reservations/get
router.get('/get', getAllReservation);

// DELETE /api/reservations/delete/:id
router.delete('/delete/:id', deleteReservation);

export default router;
