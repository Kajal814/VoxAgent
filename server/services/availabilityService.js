import Appointment from '../models/appointmentModel.js';
import generateSlots from '../utils/generateSlots.js';

const getAvailableSlots=async(date)=>{

    if(!/^d{4}-\d{2}-\d{2}$/.test(date)){
        throw new Error("Invalid date format. Use YYYY-MM-DD");
    }
    const requestedDate=new Date (`${date}T00:00:00.000Z`);
if(requestedDate.toISOString().slice(0,10)!==date){
    throw new Error("Invalid appointment date ");
}

const today=new Date().toISOString().slice(0,10);

if(date < today){
    throw new Error("Cannot check availability for a past date.");
}

const allSlots=generateSlots();

const startOfDay=new Date(`${date}T00:00:00.000Z`);
const endOfDay=new Date(`${date}T00:00:00.000Z`);
endOfDay.setUTCDate(endOfDay.getUTCDate()+1);

const bookedAppointments=await Appointment.find({
    appointmentDate:{
        $gte:startOfDay,
        $lt:endOfDay,
    },
    status:"Booked",
});

const bookedSlots=bookedAppointments.map(
    (appointment)=>appointment.timeSlot
    
)

const availableSlots=allSlots.filter((slot)=>!bookedSlots.include(slot));

return{
    date,
    totalSlots:allSlots.length,
    bookedSlots,
    availableSlots,
};
}

export default getAvailableSlots;