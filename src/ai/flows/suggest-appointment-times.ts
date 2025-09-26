'use server';

/**
 * @fileOverview Suggests available appointment times based on user preferences and provider availability.
 *
 * - suggestAppointmentTimes - A function that suggests appointment times.
 * - SuggestAppointmentTimesInput - The input type for the suggestAppointmentTimes function.
 * - SuggestAppointmentTimesOutput - The return type for the suggestAppointmentTimes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAppointmentTimesInputSchema = z.object({
  userPreferences: z
    .string()
    .describe('The user preferences for the appointment, including desired date, time, and duration.'),
  providerAvailability: z
    .string()
    .describe('The provider availability, including available dates and times.'),
});
export type SuggestAppointmentTimesInput = z.infer<
  typeof SuggestAppointmentTimesInputSchema
>;

const SuggestAppointmentTimesOutputSchema = z.object({
  suggestedTimeslots: z
    .array(z.string())
    .describe(
      'An array of suggested appointment timeslots based on user preferences and provider availability.'
    ),
});
export type SuggestAppointmentTimesOutput = z.infer<
  typeof SuggestAppointmentTimesOutputSchema
>;

export async function suggestAppointmentTimes(
  input: SuggestAppointmentTimesInput
): Promise<SuggestAppointmentTimesOutput> {
  return suggestAppointmentTimesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAppointmentTimesPrompt',
  input: {schema: SuggestAppointmentTimesInputSchema},
  output: {schema: SuggestAppointmentTimesOutputSchema},
  prompt: `Based on the user preferences and the provider availability, suggest 3 suitable timeslots for the appointment.

User Preferences: {{{userPreferences}}}
Provider Availability: {{{providerAvailability}}}

Suggested Timeslots:`,
});

const suggestAppointmentTimesFlow = ai.defineFlow(
  {
    name: 'suggestAppointmentTimesFlow',
    inputSchema: SuggestAppointmentTimesInputSchema,
    outputSchema: SuggestAppointmentTimesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
