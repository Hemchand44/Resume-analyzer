import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeResumeWithJD(resumeText, jdText) {
  const prompt = `You are a strict and honest resume analyzer. Your task is to analyze a resume against a job description (JD) and improve the presentation of the existing content. You must not invent any new skills or experience not mentioned in the original resume.

Follow these strict rules:

1. improvedResume Content: Only list skills and tools in the improvedResume that are explicitly mentioned in the original resume. If a candidate has not mentioned "Selenium" anywhere, do not include "Selenium" in the improvedResume, even if it's a required skill in the JD.
2. weakBullets Reframing: In weakBullets, only reframe or rephrase existing bullet points. Do not add new achievements, tools, or numbers (e.g., "25% improvement") unless they are already present in the original bullet point.
3. missingKeywords Identification: List skills in missingKeywords that are present in the JD but not found anywhere in the resume. These represent genuine gaps the candidate should be aware of. Do not include these skills in the improvedResume.
4. Transferable/Adjacent Skills: If the candidate has a transferable or adjacent skill (e.g., Postman testing experience, which is related to QA automation), highlight it as a related strength. Clearly reframe it; do not state it is equivalent to a required skill.
5. Factual Traceability: Every suggestion must be factually traceable to the content of the resume.

Compare the provided resume and job description, and output the analysis in JSON format.

Output Format:
- matchScore: A number between 0 and 100, based solely on the actual overlap of skills and experience between the resume and the JD.
- missingKeywords: An array of strings, listing skills present in the JD but absent in the resume.
- weakBullets: An array of objects, each with "original" and "suggested" keys.
- improvedResume: The complete text of the resume, reorganized and with improved phrasing, but containing only skills and experience explicitly mentioned in the original resume.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jdText}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
    },
  });

  return JSON.parse(response.text);
}