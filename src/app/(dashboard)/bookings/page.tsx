import { BookingsView } from '@/components/dashboard/bookings-view';
import { bookings } from '@/lib/data';

export default function BookingsPage() {
  // In a real app, you'd fetch this data from Firestore
  const bookingData = bookings;

  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-6">
        Manage Bookings
      </h1>
      <BookingsView bookings={bookingData} />
    </div>
  );
}
