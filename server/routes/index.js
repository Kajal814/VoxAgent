import express from "express";

import appointmentRoutes from "./appointmentRoutes.js";

const router = express.Router();

router.use("/appointments", appointmentRoutes);

export default router;