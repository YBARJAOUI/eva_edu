import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini API client
// Note: In Vite, we use import.meta.env for environment variables, 
// but AI Studio injects GEMINI_API_KEY into process.env.
// For safety in this specific environment, we check both or use a fallback.
const apiKey = typeof process !== 'undefined' && process.env.GEMINI_API_KEY 
  ? process.env.GEMINI_API_KEY 
  : (import.meta as any).env?.VITE_GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export interface GeneratedQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export async function generateQuestion(prompt: string): Promise<GeneratedQuestion | null> {
  if (!apiKey) {
    console.error("Gemini API key is missing.");
    return null;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert educational assessment creator. 
      Based on the following request, generate a multiple-choice question.
      
      Request: ${prompt}
      
      Return ONLY a valid JSON object with the following structure:
      {
        "question": "The question text",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswerIndex": 0, // The index of the correct option (0-3)
        "explanation": "Brief explanation of why the answer is correct"
      }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      return parsed as GeneratedQuestion;
    }
    return null;
  } catch (error) {
    console.error("Error generating question:", error);
    return null;
  }
}
