import { EventEmitter } from 'events';
const booking = new EventEmitter();

booking.on('booked',(user) => {
  console.log(`Email sent to ${user}`);
});

booking.on('booked',(user)=>{
  console.log(`Ticket generated for ${user}`);
});

booking.on('booked',(user,seatType)=>{
  console.log(`Booking recorded in the system for ${user}, seatType: ${seatType}`);
});

booking.emit('booked','Manish','VIP');
booking.emit('booked','Amesha','Regular');
booking.emit('booked','Raj','Premium');
