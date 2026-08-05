'use server';
/**
 * @fileOverview An AI agent that suggests points of interest and activities based on a destination and trip type.
 *
 * - suggestDestinationPois - A function that handles the suggestion process.
 * - SuggestDestinationPoisInput - The input type for the suggestDestinationPois function.
 * - SuggestDestinationPoisOutput - The return type for the suggestDestinationPois function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestDestinationPoisInputSchema = z.object({
  // Security Enhancement: Adding .max() to string inputs prevents Denial of Service (DoS)
  // and token exhaustion attacks by limiting the size of data passed to the LLM.
  destination: z.string().max(100).describe('The destination for which to suggest points of interest.'),
  tripType: z
    .enum(['one-way', 'round-trip', 'local', 'airport-transfer'])
    .describe('The type of trip selected by the user.'),
});
export type SuggestDestinationPoisInput = z.infer<typeof SuggestDestinationPoisInputSchema>;

const PoiSuggestionSchema = z.object({
  name: z.string().describe('The name of the point of interest or activity.'),
  description: z.string().describe('A brief description of the point of interest or activity.'),
});

const SuggestDestinationPoisOutputSchema = z.object({
  pointsOfInterest: z
    .array(PoiSuggestionSchema)
    .describe('A list of suggested points of interest and activities for the given destination.'),
});
export type SuggestDestinationPoisOutput = z.infer<typeof SuggestDestinationPoisOutputSchema>;

export async function suggestDestinationPois(
  input: SuggestDestinationPoisInput
): Promise<SuggestDestinationPoisOutput> {
  return suggestDestinationPoisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDestinationPoisPrompt',
  input: { schema: SuggestDestinationPoisInputSchema },
  output: { schema: SuggestDestinationPoisOutputSchema },
  prompt: `You are a helpful travel assistant expert in suggesting points of interest and activities.
Based on the provided destination and trip type, suggest 5-7 interesting points of interest or activities.
Consider the trip type when making suggestions; for example, 'local' or 'round-trip' implies more sightseeing opportunities than 'one-way' or 'airport-transfer'.
Ensure the suggestions are relevant and concise.

Destination: {{{destination}}}
Trip Type: {{{tripType}}}`,
});

const suggestDestinationPoisFlow = ai.defineFlow(
  {
    name: 'suggestDestinationPoisFlow',
    inputSchema: SuggestDestinationPoisInputSchema,
    outputSchema: SuggestDestinationPoisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
