import { GoogleGenAI, Type } from "@google/genai";
import { Conspiracy } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const conspiracySchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The commonly known name of the conspiracy theory." },
    summary: { type: Type.STRING, description: "A neutral, one-paragraph summary of the theory." },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 main claims or 'facts' supporting the theory.",
    },
    counterArguments: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of 3-5 common rebuttals or counter-arguments to the theory.",
    },
    references: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "The title of the source." },
          url: { type: Type.STRING, description: "A URL to the source material." },
        },
        required: ["title", "url"],
      },
      description: "A list of sources or further reading materials."
    },
  },
  required: ["title", "summary", "keyPoints", "counterArguments", "references"],
};

export const fetchConspiracyDetails = async (topic: string, language: string): Promise<Omit<Conspiracy, 'id'>> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the conspiracy theory known as "${topic}". Provide a neutral, factual breakdown using the provided JSON schema. IMPORTANT: All string *values* in the JSON response must be translated into the ${language} language. The JSON keys must remain in English.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: conspiracySchema,
      },
    });

    const jsonText = response.text.trim();
    // Gemini can sometimes wrap the JSON in markdown backticks
    const cleanedJson = jsonText.startsWith('```json') ? jsonText.replace(/^```json\n|```$/g, '') : jsonText;
    const data = JSON.parse(cleanedJson);
    
    // Basic validation
    if (!data.title || !Array.isArray(data.keyPoints)) {
        throw new Error("Invalid data structure received from API.");
    }

    return data;
  } catch (error) {
    console.error(`Error fetching conspiracy details for "${topic}" in ${language}:`, error);
    throw new Error(`Failed to fetch details for "${topic}". The topic might be too obscure or the API call failed.`);
  }
};

export const fetchInDepthAnalysis = async (topic: string, language: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide a detailed, in-depth, and neutral analysis of the conspiracy theory known as "${topic}". Structure the response as a well-written article. The response must be in the ${language} language.`,
    });

    return response.text;
  } catch (error) {
    console.error(`Error fetching in-depth analysis for "${topic}" in ${language}:`, error);
    throw new Error(`Failed to fetch in-depth analysis for "${topic}".`);
  }
};
