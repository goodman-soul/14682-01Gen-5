import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Booking, TestDriveBooking, ServiceBooking } from '@/types';
import { generateBookingId } from '@/utils/validation';

interface BookingStore {
  bookings: Booking[];
  addTestDriveBooking: (data: Omit<TestDriveBooking, 'id' | 'type' | 'status' | 'createdAt'>) => TestDriveBooking;
  addServiceBooking: (data: Omit<ServiceBooking, 'id' | 'type' | 'status' | 'createdAt'>) => ServiceBooking;
  cancelBooking: (id: string) => void;
  getBookingsByPhone: (phone: string) => Booking[];
  getBookingById: (id: string) => Booking | undefined;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set, get) => ({
      bookings: [],

      addTestDriveBooking: (data) => {
        const booking: TestDriveBooking = {
          ...data,
          id: generateBookingId('TD'),
          type: 'test-drive',
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ bookings: [booking, ...state.bookings] }));
        return booking;
      },

      addServiceBooking: (data) => {
        const booking: ServiceBooking = {
          ...data,
          id: generateBookingId('SV'),
          type: 'service',
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ bookings: [booking, ...state.bookings] }));
        return booking;
      },

      cancelBooking: (id) => {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === id ? { ...b, status: 'cancelled' } : b
          ),
        }));
      },

      getBookingsByPhone: (phone) => {
        return get().bookings.filter((b) => b.phone === phone);
      },

      getBookingById: (id) => {
        return get().bookings.find((b) => b.id === id);
      },
    }),
    {
      name: 'auto-dealer-bookings',
    }
  )
);
