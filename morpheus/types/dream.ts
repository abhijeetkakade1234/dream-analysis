export interface Dream {
  id: string;
  user_id?: string | null;
  session_id: string;
  dream_text: string;
  analysis_text: string | null;
  archetypes: string[];
  symbols: string[];
  mood?: string | null;
  created_at: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface AnalysisResponse {
  prose: string;
  archetypes: string[];
  symbols: string[];
  mood?: string;
  individuationStage?: string;
  followUpQuestion?: string;
}
