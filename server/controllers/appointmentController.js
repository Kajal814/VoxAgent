import bookAppointment from "../services/appointmentService.js";

const createAppointment = async (req, res, next) => {
  try {
    const appointment = await bookAppointment(req.body);

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully.",
      data: appointment,
    });

  } catch (error) {
    console.error("Booking Controller Error:", error.message);

    if (error.code === 11000) {
      error.statusCode = 409;
      error.message =
        "This appointment slot is already booked. Please choose another slot.";

    } else if (
      error.message &&
      error.message.includes("not available")
    ) {
      error.statusCode = 409;
      error.message =
        "This time slot is not available. Please choose another time.";

    } else if (error.name === "Error" ||
               error.name === "ValidationError" ||
               error.name === "CastError") {
      error.statusCode = 400;
    }

    next(error);
  }
};

export { createAppointment };