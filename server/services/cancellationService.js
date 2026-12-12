import Appointment from "../models/Appointment.js";

const cancelAppointment=async (appointmentId)=>{
    const appointment =await Appointment.findById(appointmentId);

    if(!appointment){
        const error=new Error("Appointment not found");
        error.statusCode=404;
        throw error;
    }

    if(appointment.status==="Cancelled"){
        const error=new Error("Appointment is already cancelled.");
        error.statusCode=409;
        throw error;
    }
    if (appointment.status==="Completed"){
        const error=new Error("Completed appointment cannot be cancelled.");
        error.statusCode=409;
        throw error;
    }
    appointment.status="Cancelled";
    await appointment.save();
    return appointment;

};

export default cancelAppointment;