export interface GroundingChunk {
  web?: {
    uri?: string; // Made optional to align with @google/genai types
    title?: string; // Made optional to align with @google/genai types
  };
  // Add other types of grounding chunks if needed in the future, e.g., maps
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  groundingChunks?: GroundingChunk[]; // Optional for bot messages to show sources
}

export interface GeminiPredictionResponse {
  text: string;
  groundingChunks?: GroundingChunk[];
}