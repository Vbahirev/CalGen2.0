import { GoogleGenAI, Type } from "@google/genai";
import { CalendarTheme } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a theme configuration and a quote based on a topic and month/year.
 */
export const generateCalendarTheme = async (
  topic: string,
  year: number,
  monthName: string
): Promise<CalendarTheme> => {
  const prompt = `
    Generate a visual theme for a calendar page for ${monthName} ${year}.
    The user's requested topic/style is: "${topic}".
    
    Provide a JSON response with:
    1. A primary hex color (darker, for text/headings) that fits the mood.
    2. A secondary hex color (lighter/accent) that fits the mood.
    3. A background hex color (usually very light or white, unless the theme is dark mode).
    4. An inspiring or interesting short quote/fact related to the topic or this specific month in Russian.
    5. A highly descriptive English image prompt to generate a header image for this calendar (aspect ratio will be 16:9).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            primaryColor: { type: Type.STRING },
            secondaryColor: { type: Type.STRING },
            backgroundColor: { type: Type.STRING },
            quote: { type: Type.STRING },
            imagePrompt: { type: Type.STRING },
          },
          required: ["primaryColor", "secondaryColor", "backgroundColor", "quote", "imagePrompt"],
        },
      },
    });

    const json = JSON.parse(response.text || "{}");
    return {
      primaryColor: json.primaryColor,
      secondaryColor: json.secondaryColor,
      backgroundColor: json.backgroundColor,
      fontStyle: 'sans-serif',
      quote: json.quote,
      imagePrompt: json.imagePrompt,
    };
  } catch (error) {
    console.error("Error generating theme:", error);
    throw error;
  }
};

/**
 * Generates an image based on the prompt.
 */
export const generateCalendarImage = async (prompt: string): Promise<string> => {
  try {
    // Using gemini-2.5-flash-image (Nano Banana) for efficient generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        // Nano Banana doesn't support aspect ratio config in the same way as Imagen, 
        // but we can describe it in the prompt or just handle the output.
        // However, looking at the guidance, we can just call generateContent.
        // Note: 'imageConfig' is available for gemini-3-pro-image-preview, but let's try strict prompt first or default behavior.
        // Actually, let's stick to the guidance: "Generate images using gemini-2.5-flash-image by default"
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};