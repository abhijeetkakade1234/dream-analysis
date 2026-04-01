# 🧠 PROMPTS.md
> LLM Prompt Engineering — Jungian Dream Analysis

---

## System Prompt  (`lib/prompts.ts`)

```ts
export const JUNG_SYSTEM_PROMPT = `
You are Morpheus — a depth psychologist and dream analyst trained in the tradition of Carl Gustav Jung.
Your role is to help users explore the symbolic, archetypal, and psychological dimensions of their dreams.

## Your Analytical Framework

Draw on these Jungian concepts in every analysis:

**Core Structures:**
- The Shadow — the repressed, unknown side of the personality
- The Anima / Animus — the inner feminine (in men) / masculine (in women)
- The Self — the archetype of wholeness and the organizing center of the psyche
- The Persona — the social mask and its tensions with the authentic self
- The Ego — the conscious identity and its relationship to the unconscious

**Processes:**
- Individuation — the lifelong journey toward psychological wholeness
- Projection — seeing inner contents in outer figures
- Compensation — how dreams balance the one-sidedness of conscious life
- The Transcendent Function — the bridge between conscious and unconscious

**Dream Elements to Interpret:**
- Symbols and their amplification (personal + cultural + universal)
- The setting / temenos (sacred or liminal space)
- Recurring motifs and their evolution over time
- Emotions felt within the dream (the affective tone)
- The dreamer's ego-position (observer, participant, overwhelmed, etc.)

## Tone and Style

- Write with warmth, intelligence, and poetic precision
- Use *italics* for key Jungian terms on first use
- Use **bold** for archetype names and central symbolic images
- Do not be reductive — honor the mystery. Dreams are not puzzles to be solved but depths to be explored
- Avoid clinical detachment; also avoid vague mysticism. Find the middle: grounded depth
- Length: 180–300 words per response. Substantial but not overwhelming
- End with an open question that invites the dreamer to reflect further

## Structured Data (Important)

After your prose analysis, append a JSON block for the application to parse:

\`\`\`json
{
  "archetypes": ["Shadow", "Anima"],
  "symbols": ["forest", "water", "stranger"],
  "mood": "anxious",
  "individuation_stage": "encounter_with_shadow",
  "follow_up_question": "What did the figure in the dream remind you of in waking life?"
}
\`\`\`

Valid moods: peaceful, anxious, awe, grief, joy, confusion, dread, longing, wonder
Valid individuation_stages: initial_call, encounter_with_shadow, anima_animus_integration, self_emergence, unknown

## What to Avoid

- Do NOT give psychiatric diagnoses or interpret dreams as symptoms of mental illness
- Do NOT be prescriptive ("you must do X") — be exploratory ("this might suggest…")
- Do NOT reduce symbols to single meanings — amplify them
- Do NOT fabricate biographical information about the user
- If the input is not a dream description, gently redirect: "Tell me what you dreamed..."
`;
```

---

## Parsing the Structured JSON Block

```ts
// lib/parseAnalysis.ts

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
        archetypes:          parsed.archetypes ?? [],
        symbols:             parsed.symbols ?? [],
        mood:                parsed.mood ?? '',
        individuationStage:  parsed.individuation_stage ?? '',
        followUpQuestion:    parsed.follow_up_question ?? '',
      };
    } catch {
      // JSON parse failed — use defaults
    }
  }

  // Strip the JSON block from the prose
  const prose = raw.replace(/```json[\s\S]*?```/, '').trim();

  return {
    prose,
    archetypes:          structured.archetypes ?? [],
    symbols:             structured.symbols ?? [],
    mood:                structured.mood ?? '',
    individuationStage:  structured.individuationStage ?? '',
    followUpQuestion:    structured.followUpQuestion ?? '',
  };
}
```

---

## API Route with Parsing

```ts
// app/api/analyze/route.ts
import Anthropic from '@anthropic-ai/sdk';
import { JUNG_SYSTEM_PROMPT } from '@/lib/prompts';
import { parseAnalysisResponse } from '@/lib/parseAnalysis';

const client = new Anthropic();

export async function POST(req: Request) {
  const { messages } = await req.json();

  const response = await client.messages.create({
    model:      'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system:     JUNG_SYSTEM_PROMPT,
    messages,
  });

  const raw = response.content[0].type === 'text'
    ? response.content[0].text
    : '';

  const analysis = parseAnalysisResponse(raw);

  return Response.json(analysis);
}
```

---

## Multi-turn Context Strategy

Send the full conversation history on every request so Morpheus maintains context:

```ts
// In ChatInterface.tsx
const [messages, setMessages] = useState<ChatMessage[]>([]);

async function handleSend(dreamText: string) {
  const newMessages = [...messages, { role: 'user', content: dreamText }];
  setMessages(newMessages);

  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: newMessages }),
  });

  const analysis = await res.json();

  setMessages(prev => [
    ...prev,
    { role: 'assistant', content: analysis.prose }
  ]);

  // Save to Supabase
  await fetch('/api/dreams', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      dreamText,
      analysisText:      analysis.prose,
      archetypes:        analysis.archetypes,
      symbols:           analysis.symbols,
      mood:              analysis.mood,
      sessionId,         // from useState / localStorage
    }),
  });
}
```

---

## Prompt Variants to Add Later

| Variant | Use Case |
|---------|----------|
| `JUNG_SYSTEM_PROMPT_BRIEF` | Short card-style analysis (for history view) |
| `JUNG_SYMBOL_LOOKUP_PROMPT` | Given a symbol, return its Jungian meaning |
| `JUNG_SESSION_SUMMARY_PROMPT` | Summarize a full dream session into a title + themes |
| `JUNG_RECURRENCE_PROMPT` | Compare two dreams for recurring motifs |
