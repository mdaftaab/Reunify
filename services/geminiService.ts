
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const MODEL_NAME = 'gemini-2.5-flash-image';

export const generateReunionImage = async (childImageBase64: string, adultImageBase64: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Create a highly realistic and heartwarming photograph where the adult version of the person in the first provided image is gently hugging the child version of themselves from the second provided image. 
    The adult (from the first image) should be embracing the child (from the second image) in a protective, loving way. 
    They are the same person at different stages of life. 
    Interaction: Natural, emotive, and seamless.
    Lighting: Soft, natural, cinematic lighting.
    Background: Completely replace the background with a clean, smooth, pure white background. 
    Style: High-quality portrait photography with a soft focus.
  `.trim();

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: adultImageBase64.split(',')[1],
              mimeType: 'image/png',
            },
          },
          {
            inlineData: {
              data: childImageBase64.split(',')[1],
              mimeType: 'image/png',
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("No image was generated. Please try different photos.");
    }

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("The AI response did not contain an image. Please try again.");
  } catch (error: any) {
    console.error("Gemini Generation Error:", error);
    throw new Error(error.message || "An unexpected error occurred during image generation.");
  }
};
