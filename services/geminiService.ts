import { GoogleGenAI } from "@google/genai";

// Simple in-memory cache to avoid re-generating images on re-renders
const imageCache = new Map<string, string>();

// --- Request Queue to handle API rate limiting ---
interface QueuedRequest {
  prompt: string;
  resolve: (url: string) => void;
  reject: (error: any) => void;
}
const requestQueue: QueuedRequest[] = [];
let isProcessing = false;

/**
 * Processes the next request in the queue.
 * Makes the API call and introduces a delay before processing the next item.
 */
const processQueue = async () => {
  if (requestQueue.length === 0) {
    isProcessing = false;
    return;
  }

  isProcessing = true;
  const { prompt, resolve } = requestQueue.shift()!;

  try {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
      imageCache.set(prompt, imageUrl);
      resolve(imageUrl);
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error(`Error generating image for prompt "${prompt}":`, error);
    // Resolve with a placeholder on error so the UI doesn't break
    const placeholderUrl = `https://picsum.photos/seed/${prompt.slice(0,10)}/500/500`;
    // Cache the placeholder to avoid retrying a failed prompt
    imageCache.set(prompt, placeholderUrl); 
    resolve(placeholderUrl);
  } finally {
    // Wait for a short duration before processing the next item to respect rate limits.
    // 1.2 seconds is a safe buffer for typical free-tier limits.
    setTimeout(processQueue, 1200);
  }
};

/**
 * Checks the cache for an image, otherwise adds a generation request to the queue.
 * @param prompt The prompt to generate an image for.
 * @returns A promise that resolves with the image URL.
 */
export const generateProductImage = async (prompt: string): Promise<string> => {
  if (imageCache.has(prompt)) {
    return imageCache.get(prompt)!;
  }

  return new Promise((resolve, reject) => {
    // Add the request to the queue
    requestQueue.push({ prompt, resolve, reject });

    // If the queue is not currently being processed, start it
    if (!isProcessing) {
      processQueue();
    }
  });
};
