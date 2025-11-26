'use server';

/**
 * @fileOverview This file defines a Genkit flow to handle booking tool calls from a voice gateway.
 *
 * It routes calls to the appropriate tool (lookupAvailability, createPendingBooking, sendBookingSummarySMS) based on the agent's request.
 *
 * @interface HandleBookingToolCallInput - The input type for the handleBookingToolCall function.
 * @interface HandleBookingToolCallOutput - The output type for the handleBookingToolCall function.
 * @function handleBookingToolCall - The main function that processes the booking tool call.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define schemas for the tools
const LookupAvailabilityInputSchema = z.object({
  date: z.string().describe('The date for which to check availability.'),
  time: z.string().describe('The time for which to check availability.'),
  location: z.string().describe('The location for which to check availability.'),
});

const CreatePendingBookingInputSchema = z.object({
  date: z.string().describe('The date of the booking.'),
  time: z.string().describe('The time of the booking.'),
  location: z.string().describe('The location of the booking.'),
  customerName: z.string().describe('The name of the customer.'),
  phoneNumber: z.string().describe('The phone number of the customer.'),
});

const SendBookingSummarySMSInputSchema = z.object({
  phoneNumber: z.string().describe('The phone number to send the SMS to.'),
  bookingDetails: z.string().describe('The details of the booking to send.'),
});

// Define tool types based on schemas
export type LookupAvailabilityInput = z.infer<typeof LookupAvailabilityInputSchema>;
export type CreatePendingBookingInput = z.infer<typeof CreatePendingBookingInputSchema>;
export type SendBookingSummarySMSInput = z.infer<typeof SendBookingSummarySMSInputSchema>;

// Define output schemas for the tools
const LookupAvailabilityOutputSchema = z.object({
  availableSlots: z
    .array(z.string())
    .describe('A list of available time slots for the given date, time, and location.'),
});

const CreatePendingBookingOutputSchema = z.object({
  bookingId: z.string().describe('The ID of the newly created booking.'),
});

const SendBookingSummarySMSOutputSchema = z.object({
  smsSent: z.boolean().describe('Whether the SMS was successfully sent.'),
});

// Define output types based on schemas
export type LookupAvailabilityOutput = z.infer<typeof LookupAvailabilityOutputSchema>;
export type CreatePendingBookingOutput = z.infer<typeof CreatePendingBookingOutputSchema>;
export type SendBookingSummarySMSOutput = z.infer<typeof SendBookingSummarySMSOutputSchema>;

// Define the tool for looking up availability
const lookupAvailability = ai.defineTool(
  {
    name: 'lookupAvailability',
    description: 'Looks up available inspection slots based on date, time, and location.',
    inputSchema: LookupAvailabilityInputSchema,
    outputSchema: LookupAvailabilityOutputSchema,
  },
  async input => {
    // TODO: Implement the logic to look up availability
    console.log("lookupAvailability called with: ", input);
    return {availableSlots: ['9:00 AM', '10:00 AM', '11:00 AM']};
  }
);

// Define the tool for creating a pending booking
const createPendingBooking = ai.defineTool(
  {
    name: 'createPendingBooking',
    description: 'Creates a new pending booking in Firestore.',
    inputSchema: CreatePendingBookingInputSchema,
    outputSchema: CreatePendingBookingOutputSchema,
  },
  async input => {\n    // TODO: Implement the logic to create a pending booking in Firestore
    console.log("createPendingBooking called with: ", input);
    return {bookingId: '12345'};
  }
);

// Define the tool for sending a booking summary SMS
const sendBookingSummarySMS = ai.defineTool(
  {
    name: 'sendBookingSummarySMS',
    description: 'Sends an SMS summary of a booking to the customer.',
    inputSchema: SendBookingSummarySMSInputSchema,
    outputSchema: SendBookingSummarySMSOutputSchema,
  },
  async input => {
    // TODO: Implement the logic to send a booking summary SMS
    console.log("sendBookingSummarySMS called with: ", input);
    console.log(
      `Simulating sending SMS to ${input.phoneNumber} with details: ${input.bookingDetails}`
    );
    return {smsSent: true};
  }
);

// Define the input schema for the handleBookingToolCall flow
const HandleBookingToolCallInputSchema = z.object({
  toolName: z
    .string()
    .describe(
      'The name of the tool to call (lookupAvailability, createPendingBooking, sendBookingSummarySMS).'
    ),
  toolInput: z.record(z.any()).describe('The input for the tool, as a JSON object.'),
});

export type HandleBookingToolCallInput = z.infer<typeof HandleBookingToolCallInputSchema>;

// Define the output schema for the handleBookingToolCall flow
const HandleBookingToolCallOutputSchema = z.object({
  result: z.record(z.any()).describe('The result of the tool call, as a JSON object.'),
});

export type HandleBookingToolCallOutput = z.infer<typeof HandleBookingToolCallOutputSchema>;

// Define the prompt
const handleBookingToolCallPrompt = ai.definePrompt({
  name: 'handleBookingToolCallPrompt',
  tools: [lookupAvailability, createPendingBooking, sendBookingSummarySMS],
  input: {schema: HandleBookingToolCallInputSchema},
  output: {schema: HandleBookingToolCallOutputSchema},
  prompt: `You are a booking assistant. The user will specify a tool to use, and the input to that tool.

  The available tools are:
  - lookupAvailability: Looks up available inspection slots based on date, time, and location.
  - createPendingBooking: Creates a new pending booking in Firestore.
  - sendBookingSummarySMS: Sends an SMS summary of a booking to the customer.

  The user will specify the tool to use and the input to that tool in the following format:
  \`\`\`json
  {
    "toolName": "<tool_name>",
    "toolInput": {
      "<input_field_1>": "<input_value_1>",
      "<input_field_2>": "<input_value_2>",
      ...
    }
  }
  \`\`\`

  Based on the toolName, call the appropriate tool with the toolInput.

  The toolInput should be passed to the tool as a JSON object.
  Return the result of the tool call as a JSON object.

  Here is the input:
  \`\`\`json
  {{{input}}}
  \`\`\`
  `,
});

// Define the flow
const handleBookingToolCallFlow = ai.defineFlow(
  {
    name: 'handleBookingToolCallFlow',
    inputSchema: HandleBookingToolCallInputSchema,
    outputSchema: HandleBookingToolCallOutputSchema,
  },
  async input => {
    // Call the prompt to determine which tool to use and with what input
    const {output} = await handleBookingToolCallPrompt(input);

    // Return the result of the tool call
    return output!;
  }
);

/**
 * Handles routing calls from the voice gateway to the appropriate tool
 * (lookupAvailability, createPendingBooking, sendBookingSummarySMS).
 *
 * @param input - The input for the booking tool call.
 * @returns The result of the tool call.
 */
export async function handleBookingToolCall(input: HandleBookingToolCallInput): Promise<HandleBookingToolCallOutput> {
  return handleBookingToolCallFlow(input);
}
