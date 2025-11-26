import type { Booking, Call } from '@/lib/types';

export const calls: Call[] = [
  {
    id: 'CALL-001',
    customerName: 'John Doe',
    timestamp: '2024-07-29T10:30:00Z',
    status: 'Completed',
    summary:
      'Customer John Doe called to inquire about a home inspection for a property at 123 Maple St. An appointment was scheduled for August 5th at 2:00 PM.',
    transcript: `Agent: Thank you for calling Burgess Inspections, this is Sarah. How can I help you?
Customer: Hi Sarah, my name is John Doe. I need to schedule a home inspection.
Agent: Absolutely, John. I can help with that. What is the address of the property?
Customer: It's 123 Maple Street, Anytown.
Agent: Got it. And what day and time works best for you?
Customer: How about next Monday in the afternoon?
Agent: Let me check... We have an opening at 2:00 PM next Monday, August 5th. Does that work?
Customer: Yes, that's perfect.
Agent: Great! I've scheduled you for 2:00 PM on August 5th at 123 Maple Street. You'll receive a confirmation email shortly. Is there anything else I can help with?
Customer: No, that's all. Thank you!
Agent: You're welcome. Have a great day!
`,
  },
  {
    id: 'CALL-002',
    customerName: 'Jane Smith',
    timestamp: '2024-07-29T11:15:00Z',
    status: 'In Progress',
    summary:
      'Customer Jane Smith is on the line, discussing a potential pest inspection add-on.',
    transcript: `Agent: Thank you for holding, Ms. Smith. I see you have a standard home inspection scheduled. Were you interested in adding a pest inspection as well?
Customer: Yes, I was thinking about it. What does that entail?
Agent: Our certified pest inspector will check for termites, carpenter ants, and other wood-destroying organisms...
`,
  },
  {
    id: 'CALL-003',
    customerName: 'Mike Johnson',
    timestamp: '2024-07-29T09:05:00Z',
    status: 'Failed',
    summary: 'Call dropped before a booking could be completed.',
    transcript: `Agent: Thank you for calling Burgess Inspections...
Customer: Hello? I need to book... (call drops)
`,
  },
];

export const bookings: Booking[] = [
  {
    id: 'BK-001',
    customerName: 'Alice Williams',
    customerPhone: '555-123-4567',
    date: '2024-08-10',
    time: '09:00 AM',
    location: '456 Oak Avenue, Springfield',
    status: 'Pending',
  },
  {
    id: 'BK-002',
    customerName: 'Bob Brown',
    customerPhone: '555-987-6543',
    date: '2024-08-11',
    time: '01:00 PM',
    location: '789 Pine Lane, Shelbyville',
    status: 'Confirmed',
  },
  {
    id: 'BK-003',
    customerName: 'Charlie Davis',
    customerPhone: '555-555-5555',
    date: '2024-08-12',
    time: '11:00 AM',
    location: '101 Elm Court, Capital City',
    status: 'Cancelled',
  },
];
