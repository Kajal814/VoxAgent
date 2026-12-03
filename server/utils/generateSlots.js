



const generateSlots = (
  startHour = 9,
  endHour = 17,
  slotDuration = 30
) => {
  const slots = [];

  const startMinutes = startHour * 60;
  const endMinutes = endHour * 60;

  for (
    let currentTime = startMinutes;
    currentTime + slotDuration <= endMinutes;
    currentTime += slotDuration
  ) {
    const hours = Math.floor(currentTime / 60);
    const minutes = currentTime % 60;

    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;
    const displayMinutes = String(minutes).padStart(2, "0");

    slots.push(
      `${String(displayHour).padStart(2, "0")}:${displayMinutes} ${period}`
    );
  }

  return slots;
};

export default generateSlots;
