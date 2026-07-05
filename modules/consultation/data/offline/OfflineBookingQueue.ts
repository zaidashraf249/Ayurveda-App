import { Booking } from '../../domain';

/**
 * Offline Booking Queue Interface
 * Enforces the repository-first offline sync pattern.
 */
export interface OfflineBookingQueue {
  enqueueBooking(booking: Booking): Promise<void>;
  dequeueBooking(): Promise<Booking | null>;
  getPendingBookings(): Promise<Booking[]>;
  clear(): Promise<void>;
}
