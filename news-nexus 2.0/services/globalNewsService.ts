import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { GroundingChunk } from "../types";

let chatInstance: Chat | null = null;

// Get API key from environment
const getApiKey = () => {
  if (typeof window !== 'undefined') {
    return (import.meta as any).env?.VITE_GEMINI_API_KEY || 'AIzaSyDSmbajXBKE6hfm1y3x3A3e5v5ZV2Xn2Xc';
  }
  return process.env?.GEMINI_API_KEY || process.env?.VITE_GEMINI_API_KEY || 'AIzaSyDSmbajXBKE6hfm1y3x3A3e5v5ZV2Xn2Xc';
};

// Utility function to initialize GoogleGenAI and the chat
const getOrCreateChat = (): Chat => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('API_KEY is not defined in the environment variables.');
  }

  // Create a new GoogleGenAI instance
  const ai = new GoogleGenAI({ apiKey });

  if (!chatInstance) {
    chatInstance = ai.chats.create({
      model: 'gemini-2.5-flash', // Using latest model for best performance
      config: {
        systemInstruction: `You are a helpful and informative global news assistant for News Nexus. You answer questions about current events, breaking news, and global affairs using Google Search to find up-to-date information. 

Key guidelines:
- Provide concise, accurate, and well-sourced answers
- Always cite your sources when using Google Search
- Focus on recent and credible news sources
- Be objective and balanced in your reporting
- If asked about specific articles, help users understand context and implications
- Keep responses conversational but professional
- Limit responses to 2-3 paragraphs unless more detail is specifically requested`,
        tools: [{ googleSearch: {} }], // Enable Google Search for real-time news
        temperature: 0.3,
        maxOutputTokens: 500,
      },
    });
  }
  return chatInstance;
};

// Function to send a message and get a streaming response
export const sendMessageToGemini = async (
  message: string,
  onNewText: (text: string, isFinal: boolean, groundingChunks?: GroundingChunk[]) => void,
  onError: (error: Error) => void,
): Promise<void> => {
  try {
    const chat = getOrCreateChat();
    const streamResponse = await chat.sendMessageStream({ message });

    let fullText = '';
    let finalGroundingChunks: GroundingChunk[] | undefined;

    for await (const chunk of streamResponse) {
      const c = chunk as GenerateContentResponse;
      if (c.text) {
        fullText += c.text;
        onNewText(fullText, false); // Update with partial text
      }
      if (c.candidates?.[0]?.groundingMetadata?.groundingChunks) {
        finalGroundingChunks = (c.candidates[0].groundingMetadata.groundingChunks as GroundingChunk[]) || [];
      }
    }
    // Final update with complete text and grounding chunks
    onNewText(fullText, true, finalGroundingChunks);
  } catch (error) {
    console.error('Global News Assistant API Error:', error);
    onError(error as Error);
  }
};

// Function to reset the chat instance (e.g., for a new conversation)
export const resetChat = () => {
  chatInstance = null;
};

// Quick news summary function for floating chat
export const getQuickNewsSummary = async (): Promise<string> => {
  try {
    const apiKey = getApiKey();
    if (!apiKey) return "News Assistant ready! Ask me about any current events.";

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Give me a brief 2-sentence summary of the most important global news happening right now.",
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
        maxOutputTokens: 100,
      }
    });

    return response.text || "News Assistant ready! Ask me about any current events.";
  } catch (error) {
    console.error('Quick news summary error:', error);
    return "News Assistant ready! Ask me about any current events.";
  }
};