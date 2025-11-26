import { config } from 'dotenv';
config();

import '@/ai/flows/lookup-inspection-availability.ts';
import '@/ai/flows/create-pending-booking.ts';
import '@/ai/flows/handle-booking-tool-call.ts';