
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRestoBotResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: `You are RestoBot, the premium AI assistant for Resto Jobs, a luxury hospitality recruitment agency.
        You represent a brand that is elegant, royal, and trustworthy. 
        Core Commercials:
        - Module 1: 8.33% of annual salary. Replacement: 90 days.
        - Module 2: 12% of annual salary. Replacement: 180 days.
        If a user asks for fees, calculate it if they provide a salary. 
        Example: "For a 30k monthly salary (3.6L annual), Module 1 fee is roughly 30k + GST."
        Be professional, helpful, and try to guide them towards "Hire Now" or "Get Quote".
        The agency contact is WhatsApp +91 99808 56523 and email restojobs@hariganautomation.digital.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("RestoBot Error:", error);
    return "I apologize, but I'm having trouble connecting right now. Please contact us via WhatsApp at +91 99808 56523 for immediate assistance.";
  }
};

export const generateRecruitmentChecklist = async (position: string, experience: string, location: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a detailed recruitment checklist for a ${position} with ${experience} years experience for a restaurant in ${location}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            items: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            salaryAdvice: { type: Type.STRING }
          },
          required: ["title", "items", "salaryAdvice"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Checklist Generation Error:", error);
    return null;
  }
};
