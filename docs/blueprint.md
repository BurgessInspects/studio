# **App Name**: Burgess AI Assistant Backend

## Core Features:

- Store Call Information: Store details about each call in Firestore, including transcripts, status, and summaries.
- Manage Pending Bookings: Store and manage pending booking requests from the voice agent in Firestore.
- Lookup Availability: Provide a Genkit tool/function to look up available inspection slots based on date, time, and location.
- Create Pending Booking: Provide a Genkit tool/function to create a new pending booking in Firestore.
- Send Booking Summary SMS: Provide a function to simulate sending an SMS summary of a booking. Log the SMS to the console for now. In the future it will use a 3rd party API such as Telnyx.
- Handle Booking Tool Call: Create a Genkit flow and HTTP endpoint to route calls from the voice gateway to the appropriate tool (lookupAvailability, createPendingBooking, sendBookingSummarySMS). The agent is used as a tool by the system to find information. In particular, a LLM could act as a tool which receives function call from a request, and incorporate the results to the output

## Style Guidelines:

- Primary color: Warm and professional blue (#3498DB) to inspire trust and competence, fitting for a home inspection company.
- Background color: Light gray (#F0F0F0), almost white to provide a clean and neutral base.
- Accent color: Muted green (#86202d), which, while still in harmony, departs from the primary due to a saturation difference, suitable for success indicators and confirmations.
- Body and headline font: 'PT Sans', a humanist sans-serif, suitable for both headlines and body text because it conveys modernity and approachability, matching the brand's needs
- Use clear, professional icons representing various aspects of home inspection, booking, and customer service.
- Ensure a clean and organized layout for displaying call information, booking details, and function results.
- Use subtle animations for loading states and transitions to enhance the user experience without being distracting.