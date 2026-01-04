import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateLighterDesign = async (prompt: string): Promise<string> => {
  try {
    const ai = getClient();
    // Using gemini-2.5-flash-image for generation as per guidelines for general image tasks
    const model = 'gemini-2.5-flash-image'; 
    
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: `Design a creative, artistic pattern or illustration for a metal cigarette lighter based on this concept: ${prompt}. The design should be vertical and suitable for a small rectangular surface. High contrast, vector style preferred.` }],
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4", // Lighters are vertical
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating design:", error);
    throw error;
  }
};