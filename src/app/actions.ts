'use server';

import { handleBookingToolCall } from '@/ai/flows/handle-booking-tool-call';
import { z } from 'zod';

const toolRunnerSchema = z.object({
  toolName: z.enum([
    'lookupAvailability',
    'createPendingBooking',
    'sendBookingSummarySMS',
  ]),
  toolInput: z.string().refine(
    (val) => {
      try {
        JSON.parse(val);
        return true;
      } catch (e) {
        return false;
      }
    },
    { message: 'Invalid JSON' }
  ),
});

export async function runTool(formData: FormData) {
  const rawData = {
    toolName: formData.get('toolName'),
    toolInput: formData.get('toolInput'),
  };

  const validation = toolRunnerSchema.safeParse(rawData);

  if (!validation.success) {
    return {
      success: false,
      error: validation.error.flatten().fieldErrors,
    };
  }

  const { toolName, toolInput } = validation.data;

  try {
    const parsedInput = JSON.parse(toolInput);
    const result = await handleBookingToolCall({
      toolName,
      toolInput: parsedInput,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Tool execution failed:', error);
    return {
      success: false,
      error: {
        _form: ['An unexpected error occurred while running the tool.'],
      },
    };
  }
}
