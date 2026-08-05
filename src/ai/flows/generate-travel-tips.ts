'use server';
/**
 * @fileOverview A Genkit flow for generating personalized travel tips based on destination and trip type.
 *
 * - generateTravelTips - A function that generates travel tips.
 * - GenerateTravelTipsInput - The input type for the generateTravelTips function.
 * - GenerateTravelTipsOutput - The return type for the generateTravelTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTravelTipsInputSchema = z.object({
  // Security Enhancement: Adding .max() to string inputs prevents Denial of Service (DoS)
  // and token exhaustion attacks by limiting the size of data passed to the LLM.
  destination: z.string().max(100).describe('The travel destination selected by the user.'),
  tripType: z
    .string()
    .max(50)
    .describe(
      'The type of trip (e.g., one-way, round trip, local, airport transfer) selected by the user.'
    ),
});
export type GenerateTravelTipsInput = z.infer<typeof GenerateTravelTipsInputSchema>;

const GenerateTravelTipsOutputSchema = z.object({
  generalTips: z.array(z.string()).describe('General travel tips for the destination.'),
  localCustoms: z
    .array(z.string())
    .describe('Information about local customs and etiquette.'),
  weatherConsiderations: z
    .array(z.string())
    .describe('Tips related to weather and what to pack.'),
  recommendedExperiences: z
    .array(z.string())
    .describe('Recommended local attractions, activities, or experiences.'),
});
export type GenerateTravelTipsOutput = z.infer<typeof GenerateTravelTipsOutputSchema>;

export async function generateTravelTips(
  input: GenerateTravelTipsInput
): Promise<GenerateTravelTipsOutput> {
  return generateTravelTipsFlow(input);
}

const travelTipsPrompt = ai.definePrompt({
  name: 'travelTipsPrompt',
  input: {schema: GenerateTravelTipsInputSchema},
  output: {schema: GenerateTravelTipsOutputSchema},
  prompt: `You are an AI assistant that provides comprehensive and helpful travel tips.

Based on the user's destination and trip type, provide relevant travel tips covering:
- General travel advice.
- Local customs and etiquette.
- Weather considerations and packing advice.
- Recommended local attractions, activities, or experiences.

Be concise, informative, and actionable. Format the output as JSON according to the provided schema.

Destination: {{{destination}}}
Trip Type: {{{tripType}}}`,
});

const generateTravelTipsFlow = ai.defineFlow(
  {
    name: 'generateTravelTipsFlow',
    inputSchema: GenerateTravelTipsInputSchema,
    outputSchema: GenerateTravelTipsOutputSchema,
  },
  async input => {
    const {output} = await travelTipsPrompt(input);
    return output!;
  }
);
