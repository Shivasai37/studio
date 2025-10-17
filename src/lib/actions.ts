"use server";

import { formatResume, type FormatResumeInput } from "@/ai/flows/resume-formatting";

export async function generateResumeAction(input: FormatResumeInput) {
  try {
    const result = await formatResume(input);
    return { success: true, data: result.formattedResume };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to generate resume. Please try again." };
  }
}
