'use server';

import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';
import { CardDraft } from './types';

const client = new Anthropic();

const cardDraftSchema = z.object({
  name: z.string().describe('Full name of the person'),
  jobTitle: z.string().describe('Current or most recent job title'),
  yearsExperience: z.number().int().min(0).describe('Total years of professional experience'),
  skills: z
    .tuple([z.string(), z.string(), z.string(), z.string()])
    .describe('Exactly 4 most prominent skills from the resume'),
  currentCompany: z.string().describe('Current or most recent employer name'),
  seniorityLevel: z
    .enum(['Junior', 'Mid', 'Senior', 'Staff'])
    .describe(
      'Inferred seniority: Junior (0-2 yrs), Mid (3-5 yrs), Senior (6-10 yrs), Staff (10+ yrs or staff/principal/distinguished title)'
    ),
  bio: z
    .string()
    .describe(
      'A single witty sentence written in the style of a Pokédex entry, referring to the person in third person. Should be fun and professional.'
    ),
});

export async function parseResume(
  content: string,
  isPdf: boolean
): Promise<{ success: true; data: CardDraft } | { success: false; error: string }> {
  try {
    let resumeText = content;

    if (isPdf) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { PDFParse } = (await import('pdf-parse')) as any;
      const buffer = Buffer.from(content, 'base64');
      const result = await new PDFParse({ data: buffer }).getText();
      resumeText = result.text;
    }

    if (resumeText.trim().length < 50) {
      return { success: false, error: 'Resume text is too short. Please provide more content.' };
    }

    const response = await client.messages.parse({
      model: 'claude-opus-4-7',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `Extract structured information from the following resume to create a Pokémon-style trading card profile. Be accurate with the data. For skills, pick the 4 most impressive and specific ones (avoid generic skills like "communication"). Generate a fun, witty Pokédex-style bio sentence.

Resume:
${resumeText}`,
        },
      ],
      output_config: {
        format: zodOutputFormat(cardDraftSchema),
      },
    });

    if (!response.parsed_output) {
      return { success: false, error: 'Failed to parse resume output.' };
    }

    return { success: true, data: response.parsed_output as CardDraft };
  } catch (err) {
    console.error('Resume parsing error:', err);
    return {
      success: false,
      error: 'Failed to parse resume. Please check your API key and try again.',
    };
  }
}
