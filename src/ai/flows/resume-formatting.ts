'use server';
/**
 * @fileOverview An AI-powered resume formatting tool.
 *
 * - formatResume - A function that formats user's professional experiences into one or more industry standard resume formats.
 * - FormatResumeInput - The input type for the formatResume function.
 * - FormatResumeOutput - The return type for the formatResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FormatResumeInputSchema = z.object({
  name: z.string().describe('The full name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  phone: z.string().describe('The phone number of the user.'),
  linkedin: z.string().optional().describe('The LinkedIn profile URL of the user.'),
  github: z.string().optional().describe('The GitHub profile URL of the user.'),
  objective: z.string().describe('A brief career objective or summary.'),
  experiences: z.array(
    z.object({
      title: z.string().describe('The job title.'),
      company: z.string().describe('The company name.'),
      location: z.string().describe('The location of the company.'),
      startDate: z.string().describe('The start date of the job (e.g., January 2020).'),
      endDate: z.string().optional().describe('The end date of the job (e.g., February 2022), or leave blank if current.'),
      description: z.string().describe('A description of the job responsibilities and achievements.'),
    })
  ).describe('A list of professional experiences.'),
  skills: z.array(z.string()).describe('A list of skills.'),
  education: z.array(
    z.object({
      institution: z.string().describe('The name of the educational institution.'),
      degree: z.string().describe('The degree earned.'),
      location: z.string().describe('The location of the institution.'),
      startDate: z.string().describe('The start date of the education (e.g., September 2016).'),
      endDate: z.string().describe('The end date of the education (e.g., May 2020).'),
      description: z.string().optional().describe('A description of relevant coursework or achievements.'),
    })
  ).describe('A list of educational experiences.'),
  resumeFormat: z.enum(['Chronological', 'Functional', 'Combination']).describe('The desired resume format.'),
});
export type FormatResumeInput = z.infer<typeof FormatResumeInputSchema>;

const FormatResumeOutputSchema = z.object({
  formattedResume: z.string().describe('The formatted resume in plain text.'),
});
export type FormatResumeOutput = z.infer<typeof FormatResumeOutputSchema>;

export async function formatResume(input: FormatResumeInput): Promise<FormatResumeOutput> {
  return formatResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'formatResumePrompt',
  input: {schema: FormatResumeInputSchema},
  output: {schema: FormatResumeOutputSchema},
  prompt: `You are a professional resume writer. You will take the user's information and format it into a resume based on the format the user specifies.

User name: {{{name}}}
User email: {{{email}}}
User phone: {{{phone}}}
{{#if linkedin}}User LinkedIn: {{{linkedin}}}{{/if}}
{{#if github}}User Github: {{{github}}}{{/if}}
Objective: {{{objective}}}

Experiences:
{{#each experiences}}
  Title: {{{title}}}
  Company: {{{company}}}
  Location: {{{location}}}
  Start Date: {{{startDate}}}
  {{#if endDate}}End Date: {{{endDate}}}{{/if}}
  Description: {{{description}}}
{{/each}}

Skills:
{{#each skills}}
  - {{{this}}}
{{/each}}

Education:
{{#each education}}
  Institution: {{{institution}}}
  Degree: {{{degree}}}
  Location: {{{location}}}
  Start Date: {{{startDate}}}
  End Date: {{{endDate}}}
  {{#if description}}Description: {{{description}}}{{/if}}
{{/each}}

Resume Format: {{{resumeFormat}}}

Format the above information into a professional resume in the {{{resumeFormat}}} format.
`,
});

const formatResumeFlow = ai.defineFlow(
  {
    name: 'formatResumeFlow',
    inputSchema: FormatResumeInputSchema,
    outputSchema: FormatResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
