
import { GoogleGenAI, Type } from "@google/genai";
import { NicheSuggestion, YTChannel, ShortsBlueprint } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async discoverNiches(broadCategory: string): Promise<NicheSuggestion[]> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest 5 profitable and specific sub-niches for YouTube Shorts within the broad category of "${broadCategory}". 
      Focus on "Blue Ocean" opportunities that aren't yet saturated but have high engagement potential.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              saturation: { type: Type.STRING },
              growthPotential: { type: Type.INTEGER },
              monetizationRating: { type: Type.INTEGER },
              targetAudience: { type: Type.STRING },
              exampleHook: { type: Type.STRING },
            },
            required: ["id", "name", "category", "description", "saturation", "growthPotential", "monetizationRating", "targetAudience", "exampleHook"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '[]');
    } catch (e) {
      console.error("Failed to parse niche discovery response", e);
      return [];
    }
  },

  async exploreShortsTrends(query: string): Promise<ShortsBlueprint[]> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Search for trending YouTube Shorts patterns and viral content concepts related to: "${query}". 
      Provide 4 unique "Shorts Blueprints" that are currently gaining traction. 
      Include the core concept, what triggers the viral algorithm (viralTrigger), the visual style to use, estimated reach, and production difficulty.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              concept: { type: Type.STRING },
              viralTrigger: { type: Type.STRING },
              visualStyle: { type: Type.STRING },
              estimatedReach: { type: Type.STRING },
              difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
            },
            required: ["concept", "viralTrigger", "visualStyle", "estimatedReach", "difficulty"]
          }
        }
      }
    });

    try {
      return JSON.parse(response.text || '[]');
    } catch (e) {
      console.error("Failed to parse shorts trends response", e);
      return [];
    }
  },

  async findSimilarChannels(sourceChannel: string): Promise<YTChannel[]> {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find 4 YouTube channels that are highly similar in niche, content style, or target audience to the channel "${sourceChannel}". 
      Return realistic data for these channels including their handle, category, and estimated stats. 
      The description should explain why they are similar to ${sourceChannel}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              handle: { type: Type.STRING },
              category: { type: Type.STRING },
              subscribers: { type: Type.STRING },
              monthlyViews: { type: Type.STRING },
              growthRate: { type: Type.NUMBER },
              topShortViews: { type: Type.STRING },
              avgShortDuration: { type: Type.STRING },
              estimatedEarnings: { type: Type.STRING },
              description: { type: Type.STRING },
              avatar: { type: Type.STRING },
            },
            required: ["id", "name", "handle", "category", "subscribers", "monthlyViews", "growthRate", "topShortViews", "avgShortDuration", "estimatedEarnings", "description", "avatar"]
          }
        }
      }
    });

    try {
      const results = JSON.parse(response.text || '[]');
      return results.map((c: any) => ({
        ...c,
        avatar: c.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.name}`
      }));
    } catch (e) {
      console.error("Failed to parse similar channels response", e);
      return [];
    }
  }
};
