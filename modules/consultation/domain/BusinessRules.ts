import { Slot } from './Slot';
import { Booking as BookingEntity } from './Booking';

export class ConsultationBusinessRules {
  /**
   * Slot Availability Rule
   * A slot is available only if `isAvailable` is true and `startTime` is in the future.
   */
  static isSlotAvailable(slot: Slot): boolean {
    return slot.isAvailable && !slot.isExpired;
  }

  /**
   * Slot Expiration Rule
   * A slot is considered expired if its start time has passed.
   */
  static isSlotExpired(slot: Slot): boolean {
    return slot.isExpired;
  }

  /**
   * Double Booking Prevention Rule
   * Returns true if there are no existing confirmed bookings for the given slot.
   */
  static canBookSlot(doctorId: string, slotTime: string, slotDate: string, existingBookings: BookingEntity[]): boolean {
    const isDoubleBooked = existingBookings.some(
      (b) => b.doctorId === doctorId && b.slotTime === slotTime && b.slotDate === slotDate && b.status === 'CONFIRMED'
    );
    return !isDoubleBooked;
  }

  /**
   * Cancellation Rules
   * A booking can be cancelled if it is CONFIRMED and the slot start time is more than 2 hours away.
   */
  static canCancelBooking(booking: BookingEntity, slot: Slot): boolean {
    if (booking.status !== 'CONFIRMED') return false;
    
    const now = new Date();
    const hoursDifference = (slot.startTime.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    return hoursDifference > 2; // Must cancel at least 2 hours prior
  }
}
