
import { GoogleGenAI, Type, Modality } from "@google/genai";

// 1. Creative Studio: Veo Video Generation
export const generateProductVideo = async (imageB64: string, prompt: string, isPortrait: boolean = false) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt || 'An elegant cinematic product showcase',
      image: {
        imageBytes: imageB64.split(',')[1],
        mimeType: 'image/png'
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: isPortrait ? '9:16' : '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Veo Error:", error);
    throw error;
  }
};

// 2. Creative Studio: Image Generation (Nano Banana Pro)
export const generateImage = async (prompt: string, size: '1K' | '2K' | '4K' = '1K') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: { aspectRatio: "1:1", imageSize: size }
      }
    });
    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return part?.inlineData ? `data:image/png;base64,${part.inlineData.data}` : null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

// 3. Creative Studio: Image Editing (Nano Banana)
export const editImage = async (imageB64: string, prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: imageB64.split(',')[1], mimeType: 'image/png' } },
          { text: prompt }
        ]
      }
    });
    const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
    return part?.inlineData ? `data:image/png;base64,${part.inlineData.data}` : null;
  } catch (error) {
    console.error("Image Edit Error:", error);
    throw error;
  }
};

// 4. Intelligence: Advanced Thinking Chat
export const getThinkingAdvice = async (query: string, context: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Context: ${context}\n\nUser Question: ${query}`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Thinking Mode Error:", error);
    return "Error in reasoning engine.";
  }
};

// 5. Grounding: Maps Support
export const searchNearbyStores = async (query: string, lat?: number, lng?: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find stores for: ${query}`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: lat && lng ? { latitude: lat, longitude: lng } : undefined
          }
        }
      }
    });
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    return {
      text: response.text,
      links: chunks?.filter((c: any) => c.maps).map((c: any) => ({
        title: c.maps.title,
        uri: c.maps.uri
      })) || []
    };
  } catch (error) {
    console.error("Maps Error:", error);
    throw error;
  }
};

// 6. Intelligence: Fast Flash-Lite Support
export const getFastResponse = async (query: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite-latest',
      contents: query,
    });
    return response.text;
  } catch (error) {
    return "Lite response unavailable.";
  }
};

// 7. Analysis: Image/Video Understanding
export const analyzeMedia = async (mediaB64: string, mimeType: string, prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          { inlineData: { data: mediaB64.split(',')[1], mimeType: mimeType } },
          { text: prompt }
        ]
      }
    });
    return response.text;
  } catch (error) {
    return "Media analysis failed.";
  }
};

// 8. Content: Product Description Generation
// Fixed missing export for SellerDashboard.tsx
export const generateProductDescription = async (name: string, category: string, features: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a professional and persuasive product description for a marketplace listing.
      Product Name: ${name}
      Category: ${category}
      Key Features: ${features}
      
      Return only the description text.`,
    });
    return response.text || "Failed to generate description.";
  } catch (error) {
    console.error("Description Gen Error:", error);
    return "Error generating description.";
  }
};
