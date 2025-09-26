'use server';

import { suggestAppointmentTimes } from '@/ai/flows/suggest-appointment-times';
import type { SuggestAppointmentTimesOutput } from '@/ai/flows/suggest-appointment-times';

export async function getSuggestedTimes(
  userPreferences: string,
  providerAvailability: string
): Promise<SuggestAppointmentTimesOutput> {
  try {
    const result = await suggestAppointmentTimes({
      userPreferences,
      providerAvailability,
    });
    return result;
  } catch (error) {
    console.error('Error suggesting appointment times:', error);
    return { suggestedTimeslots: [] };
  }
}
