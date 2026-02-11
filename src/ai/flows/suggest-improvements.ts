// src/ai/flows/suggest-improvements.ts
'use server';
/**
 * @fileOverview A flow to suggest improvements to user-submitted ideas based on clarity, integrity, and tone.
 *
 * - suggestImprovements - A function that analyzes text and suggests improvements.
 * - SuggestImprovementsInput - The input type for the suggestImprovements function.
 * - SuggestImprovementsOutput - The return type for the suggestImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovementsInputSchema = z.object({
  text: z
    .string()
    .describe(
      'The text of the idea submission to be analyzed for clarity, integrity, and tone.'
    ),
});
export type SuggestImprovementsInput = z.infer<typeof SuggestImprovementsInputSchema>;

const SuggestImprovementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('AI-powered suggestions for improving the clarity, integrity, and tone of the input text.'),
});
export type SuggestImprovementsOutput = z.infer<typeof SuggestImprovementsOutputSchema>;

export async function suggestImprovements(input: SuggestImprovementsInput): Promise<SuggestImprovementsOutput> {
  return suggestImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImprovementsPrompt',
  input: {schema: SuggestImprovementsInputSchema},
  output: {schema: SuggestImprovementsOutputSchema},
  prompt: `You are an AI assistant designed to provide suggestions for improving the clarity, integrity, and tone of user-submitted ideas for the Bharat Insight Platform. The platform encourages structured thinking, respectful debate, and collective problem-solving.

Analyze the following text and provide specific, actionable suggestions for improvement. Focus on how to make the text more clear, ensure it reflects integrity, and maintains a positive and constructive tone. Aim to encourage accountability over outrage, promote clarity over ideology, and foster innovation through responsibility.

Text to analyze: {{{text}}}

Suggestions:`,
});

const suggestImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestImprovementsFlow',
    inputSchema: SuggestImprovementsInputSchema,
    outputSchema: SuggestImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
