export type CallStatus = 'Completed' | 'In Progress' | 'Failed';

export interface Call {
  id: string;
  customerName: string;
  timestamp: string;
  status: CallStatus;
  summary: string;
  transcript: string;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export interface Booking {
  id: string;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  location: string;
  status: BookingStatus;
}
