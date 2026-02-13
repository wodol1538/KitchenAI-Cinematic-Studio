
import { GoogleGenAI } from "@google/genai";
import { GenerationSettings, GenerationModel } from "../types";

export const generateDetailedPrompt = async (settings: GenerationSettings): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Act as a world-class cinematography director. Create a highly detailed, technical, and descriptive video prompt for an AI video generator (Veo). 
  The scene is an "Automated Kitchen Work Scene" that closely resembles real life but with futuristic automation.
  
  User Preferences:
  - Specific Task: ${settings.task}
  - Visual Style: ${settings.style}
  - Lighting: ${settings.lighting}
  
  The prompt should include:
  1. Camera movement (e.g., slow tracking shot, macro close-ups).
  2. Specific robotic actions (sleek mechanical arms, precision movements).
  3. Material details (brushed stainless steel, steam, water droplets, vibrant fresh ingredients).
  4. Atmosphere and mood.
  
  Keep it under 150 words. Focus on realism and high production value.`;

  const response = await ai.models.generateContent({
    model: GenerationModel.GEMINI_PRO,
    contents: prompt,
    config: { thinkingConfig: { thinkingBudget: 1000 } }
  });

  return response.text || "A hyper-realistic automated kitchen scene.";
};

export const startVideoGeneration = async (prompt: string, settings: GenerationSettings) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const operation = await ai.models.generateVideos({
    model: GenerationModel.VEO_FAST,
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: settings.resolution,
      aspectRatio: settings.aspectRatio
    }
  });

  return operation;
};

export const pollOperation = async (operation: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return await ai.operations.getVideosOperation({ operation });
};

export const fetchVideoBlob = async (uri: string): Promise<string> => {
  const response = await fetch(`${uri}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
