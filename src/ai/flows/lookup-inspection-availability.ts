'use server';

/**
 * @fileOverview This file defines a Genkit flow for looking up available inspection slots.
 *
 * The flow takes date, time, and location as input and returns whether there are available inspection slots.
 *
 * @interface LookupInspectionAvailabilityInput - The input type for the lookupInspectionAvailability function.
 * @interface LookupInspectionAvailabilityOutput - The output type for the lookupInspectionAvailability function.
 * @function lookupInspectionAvailability - A function that handles the lookup inspection availability process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LookupInspectionAvailabilityInputSchema = z.object({
  date: z.string().describe('The date for the inspection (YYYY-MM-DD).'),
  time: z.string().describe('The time for the inspection (HH:MM).'),
  location: z.string().describe('The location for the inspection.'),
});
export type LookupInspectionAvailabilityInput = z.infer<
  typeof LookupInspectionAvailabilityInputSchema
>;

const LookupInspectionAvailabilityOutputSchema = z.object({
  available: z.boolean().describe('Whether there are available inspection slots.'),
});
export type LookupInspectionAvailabilityOutput = z.infer<
  typeof LookupInspectionAvailabilityOutputSchema
>;

export async function lookupInspectionAvailability(
  input: LookupInspectionAvailabilityInput
): Promise<LookupInspectionAvailabilityOutput> {
  return lookupInspectionAvailabilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lookupInspectionAvailabilityPrompt',
  input: {schema: LookupInspectionAvailabilityInputSchema},
  output: {schema: LookupInspectionAvailabilityOutputSchema},
  prompt: `You are an assistant that looks up inspection availability.\n\nGiven the following date, time, and location, determine if there are available inspection slots.\n\nDate: {{{date}}}
Time: {{{time}}}
Location: {{{location}}}
\nRespond with true if there are available slots, false otherwise.`,
});

const lookupInspectionAvailabilityFlow = ai.defineFlow(
  {
    name: 'lookupInspectionAvailabilityFlow',
    inputSchema: LookupInspectionAvailabilityInputSchema,
    outputSchema: LookupInspectionAvailabilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
