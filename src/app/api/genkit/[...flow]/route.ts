import { defineNextHandler } from '@genkit-ai/next';
import '@/ai/flows/lookup-inspection-availability';
import '@/ai/flows/create-pending-booking';
import '@/ai/flows/handle-booking-tool-call';

export const POST = defineNextHandler();
