import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResponse, ExperienceLevel } from '../types';
import { getAnalysisPrompt } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        ats_score: { type: Type.NUMBER },
        job_fit_score: { type: Type.NUMBER },
        matched_keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        missing_keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        recommended_keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        observations: { type: Type.STRING },
        improvement_recommendations: {
            type: Type.OBJECT,
            properties: {
                headline_summary: { type: Type.STRING },
                skills_section: { type: Type.STRING },
                experience_section: { type: Type.STRING },
                formatting: { type: Type.STRING },
            },
        },
        ats_summary: { type: Type.STRING },
        custom_advice: {
            type: Type.OBJECT,
            properties: {
                fresher: { type: Type.STRING },
                entry: { type: Type.STRING },
                mid: { type: Type.STRING },
                senior: { type: Type.STRING },
                executive: { type: Type.STRING },
            }
        },
        bullet_point_rewrites: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    before: { type: Type.STRING },
                    after: { type: Type.STRING },
                },
            },
        },
    },
};


export const analyzeResume = async (
    resume: string,
    jobDescription: string,
    experienceLevel: ExperienceLevel
): Promise<AnalysisResponse> => {
    const prompt = getAnalysisPrompt(resume, jobDescription, experienceLevel);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as AnalysisResponse;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get analysis from Gemini API.");
    }
};
