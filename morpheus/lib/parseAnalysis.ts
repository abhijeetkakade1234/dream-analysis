export interface AnalysisParsed {
  prose: string;
  archetypes: string[];
  symbols: string[];
  mood: string;
  individuationStage: string;
  followUpQuestion: string;
}

export function parseAnalysisResponse(raw: string): AnalysisParsed {
  const jsonMatch = raw.match(/```json\s*([\s\S]*?)```/);

  let structured: Partial<AnalysisParsed> = {};

  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      structured = {
        archetypes: parsed.archetypes ?? [],
        symbols: parsed.symbols ?? [],
        mood: parsed.mood ?? "",
        individuationStage: parsed.individuation_stage ?? "",
        followUpQuestion: parsed.follow_up_question ?? "",
      };
    } catch {
      structured = {};
    }
  }

  const prose = raw.replace(/```json[\s\S]*?```/, "").trim();

  return {
    prose,
    archetypes: structured.archetypes ?? [],
    symbols: structured.symbols ?? [],
    mood: structured.mood ?? "",
    individuationStage: structured.individuationStage ?? "",
    followUpQuestion: structured.followUpQuestion ?? "",
  };
}
