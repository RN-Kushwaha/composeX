'use server';

/**
 * @fileOverview An AI agent that suggests styles for document elements and containers.
 *
 * - suggestStyles - A function that takes document content as input and provides styling suggestions.
 * - SuggestStylesInput - The input type for the suggestStyles function.
 * - SuggestStylesOutput - The return type for the suggestStyles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestStylesInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the document to be styled.'),
});
export type SuggestStylesInput = z.infer<typeof SuggestStylesInputSchema>;

const SuggestStylesOutputSchema = z.object({
  stylingSuggestions: z
    .string()
    .describe(
      'Styling suggestions for elements and containers in the document.'
    ),
});
export type SuggestStylesOutput = z.infer<typeof SuggestStylesOutputSchema>;

export async function suggestStyles(
  input: SuggestStylesInput
): Promise<SuggestStylesOutput> {
  return suggestStylesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestStylesPrompt',
  input: {schema: SuggestStylesInputSchema},
  output: {schema: SuggestStylesOutputSchema},
  prompt: `You are an AI styling assistant. Review the following document content and provide styling suggestions for elements and containers to improve its visual appearance.\n\nDocument Content: {{{documentContent}}}\n\nStyling Suggestions:`, // Removed the reference to Primary Color as that should be applied in the UI
});

const suggestStylesFlow = ai.defineFlow(
  {
    name: 'suggestStylesFlow',
    inputSchema: SuggestStylesInputSchema,
    outputSchema: SuggestStylesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
