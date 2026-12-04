import Appointment from "../models/Appointment.js";
import getAvailableSlots from "./availabilityService.js";


const bookAppointment=async({
    patientName,
    phone,
    email,
    appointmentDate,
    timeSlot,
    reason,
})=>{
if (!patientName||!patientName.trim()){
    throw new Error("Patient name is required .");
}
if(!phone || !/^\+?[0-9]{10,15}$/.test(phone.trim())){
    throw new Error("Enter a valid phone number");
}

if(
    typeof appointmentDate !=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate)){
throw new Error("Invalid date format. Use YYYY-MM-DD.");
    }

    const requestedDate=new Date(`${appointmentDate}T00:00:00.000Z`);
if(requestedDate.toISOString().slice(0,10)!==appointmentDate){
    throw new Error("Invalid appointment date.");
}
    if (!timeSlot || typeof timeSlot !== "string") {
  throw new Error("Appointment time slot is required.");
}

const availability = await getAvailableSlots(appointmentDate);
if(!availability.availableSlots.includes(timeSlot)){
    throw new Error(`The selected time slot (${timeSlot}) is not available on ${appointmentDate}.`);
}

const appointment =await Appointment.create({
    patientName:patientName.trim(),
    phone:phone.trim(),
    email:email?.trim().toLowerCase(),
    appointmentDate:new Date(`${appointmentDate}T00:00:00.000Z`),
    timeSlot,
    reason:reason?.trim(),
    status:"Booked",
});

return appointment;

}

export default bookAppointment;



