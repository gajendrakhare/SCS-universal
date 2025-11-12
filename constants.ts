import { ExperienceLevel } from "./types";

export const EXPERIENCE_LEVELS: { value: ExperienceLevel, label: string }[] = [
    { value: 'fresher', label: 'Fresher / Student' },
    { value: 'entry', label: 'Entry-Level (0-2 years)' },
    { value: 'mid', label: 'Mid-Level (3-7 years)' },
    { value: 'senior', label: 'Senior (8-15 years)' },
    { value: 'executive', label: 'Executive (15+ years)' },
];

export const getAnalysisPrompt = (resume: string, jobDescription: string, experienceLevel: ExperienceLevel): string => {
    return `
As an expert career coach and professional resume writer specializing in ATS optimization, your task is to analyze the provided resume against the given job description for a candidate with an experience level of "${experienceLevel}".

Provide a detailed analysis in a structured JSON format. The scores should be on a scale of 1-100. The feedback must be constructive, specific, and actionable.

**Input Resume:**
\`\`\`
${resume}
\`\`\`

**Input Job Description:**
\`\`\`
${jobDescription}
\`\`\`

**Experience Level:**
${experienceLevel}

Please analyze and output ONLY a valid JSON object matching the provided schema. Do not include any text or markdown formatting before or after the JSON object.

Based on the inputs, generate a response with the following structure:
{
  "ats_score": XX,
  "job_fit_score": XX,
  "matched_keywords": ["keyword1", "keyword2"],
  "missing_keywords": ["keyword3", "keyword4"],
  "recommended_keywords": ["keyword5", "keyword6"],
  "observations": "Brief summary of resume strengths and weaknesses.",
  "improvement_recommendations": {
    "headline_summary": "Recommendations for the headline and professional summary.",
    "skills_section": "Recommendations for the skills section.",
    "experience_section": "Recommendations for the work experience section, focusing on quantification and action verbs.",
    "formatting": "Recommendations for ATS-friendly formatting and layout."
  },
  "ats_summary": "A 3-5 line ATS-optimized professional summary suggestion.",
  "custom_advice": {
    "fresher": "Specific advice for freshers.",
    "entry": "Specific advice for entry-level professionals.",
    "mid": "Specific advice for mid-level professionals.",
    "senior": "Specific advice for senior professionals.",
    "executive": "Specific advice for executives."
  },
  "bullet_point_rewrites": [
    {"before": "Original bullet point from resume.", "after": "An improved, quantified, and action-oriented version."},
    {"before": "Another original bullet point.", "after": "Another improved version."}
  ]
}
`;
};
