import { Injectable, signal } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI | null = null;
  loading = signal(false);

  constructor() {
    // IMPORTANT: The API_KEY is expected to be set in the environment.
    // Do not hardcode or ask the user for it.
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      console.error('API_KEY environment variable not set.');
    }
  }

  async generatePracticeSentence(topic: string): Promise<string> {
    if (!this.ai) {
      return "Gemini API is not configured.";
    }
    
    this.loading.set(true);
    try {
      const prompt = `Create one simple, new English sentence for a 10-year-old ESL student about '${topic}'. The sentence should be different from common examples. Use simple past tense, preferences, or advice. Return only the sentence itself, with no extra text or quotation marks.`;
      
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.8,
          maxOutputTokens: 50,
          // FIX: Added thinkingConfig to reserve tokens for the final output when maxOutputTokens is set with gemini-2.5-flash.
          thinkingConfig: { thinkingBudget: 25 },
        }
      });

      // FIX: Safely access and trim the response text, providing a fallback for empty responses.
      return response.text?.trim() || "The AI returned an empty sentence. Please try again.";
    } catch (error) {
      console.error("Error generating sentence with Gemini:", error);
      return "Sorry, I couldn't think of a sentence right now. Let's try again later!";
    } finally {
      this.loading.set(false);
    }
  }
}
