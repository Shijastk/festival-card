
import { GoogleGenAI, Type } from "@google/genai";
import { ArtCategory } from "../types";

export const generateArtMotto = async (name: string, category: ArtCategory): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a single, inspiring, 5-8 word artistic motto for a participant named "${name}" who is part of the "${category}" category at the Intentia Arts Fest. The motto should be poetic and professional. Return only the text.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text.trim().replace(/^"|"$/g, '') || "Where Imagination Meets Reality";
  } catch (error) {
    console.error("Error generating motto:", error);
    return "Creating the Future Through Art";
  }
};
