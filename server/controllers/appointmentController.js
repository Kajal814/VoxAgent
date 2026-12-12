import bookAppointment from "../services/appointmentService.js";
import getAvailableSlots from "../services/availabilityService.js";
import cancelAppointment from "../services/cancellationService.js";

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

const checkAvailability = async (req, res, next) => {
  try{
const {date} =req.query;
const availability=await getAvailableSlots(date);
res.status(200).json({
  success:true,
  message:"Available slots fetched sucessfully",
  data:availability,
});
  }
catch(error){
  error.statusCode=error.status || 400;
  next(error);
}
};

const cancelAppointmentById=async(req,res,next)=>{
  try{
    const{appointmentId}=req.params;
      const appointment = await cancelAppointment(appointmentId);

    res.status(200).json({
      success:true,
      message:"Appointment cancelled successfully.",
data:appointment,
      });
    }
    catch(error){
      if(error.name==="CastError"){
        error.statusCode=400;
        error.message="Invalid appointment ID.";

      }
      next(error);
    }
}

export { 
  createAppointment ,
 checkAvailability,
 cancelAppointmentById,
};