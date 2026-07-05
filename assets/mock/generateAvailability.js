const fs = require('fs');
const path = require('path');

const doctors = Array.from({ length: 15 }).map((_, i) => `DOC00${(i + 1).toString().padStart(2, '0')}`);
const availability = [];

const today = new Date();
for (let i = 0; i < 7; i++) {
  const d = new Date(today);
  d.setDate(d.getDate() + i);
  const dateStr = d.toISOString().split('T')[0];

  for (const doctorId of doctors) {
    availability.push({
      doctorId,
      date: dateStr,
      slots: [
        { slotId: `S1`, startTime: "09:00 AM", endTime: "09:30 AM", isAvailable: true, isExpired: i === 0 },
        { slotId: `S2`, startTime: "09:30 AM", endTime: "10:00 AM", isAvailable: false, isExpired: i === 0 },
        { slotId: `S3`, startTime: "10:00 AM", endTime: "10:30 AM", isAvailable: true, isExpired: false },
        { slotId: `S4`, startTime: "10:30 AM", endTime: "11:00 AM", isAvailable: true, isExpired: false },
        { slotId: `S5`, startTime: "11:00 AM", endTime: "11:30 AM", isAvailable: false, isExpired: false },
        { slotId: `S6`, startTime: "02:00 PM", endTime: "02:30 PM", isAvailable: true, isExpired: false },
        { slotId: `S7`, startTime: "02:30 PM", endTime: "03:00 PM", isAvailable: true, isExpired: false },
      ]
    });
  }
}

fs.writeFileSync(path.join(__dirname, 'availability.json'), JSON.stringify(availability, null, 2));
console.log('availability.json generated');
