import express from "express";
import {
    createAppointment,
    checkAvailability,
    cancelAppointmentById,
} from "../controllers/appointmentController.js";

const router=express.Router();

router.post("/book",createAppointment);
router.get("/availability",checkAvailability);
router.patch("/:appointmentId/cancel",cancelAppointmentById);
export default router;
    
