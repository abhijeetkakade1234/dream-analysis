# 🏗️ ARCHITECTURE.md
> Morpheus — Dream Analysis App · Next.js Build Guide

---

## Stack

| Layer        | Tech                                      |
|-------------|-------------------------------------------|
| Framework   | Next.js 14+ (App Router)                  |
| Database    | Supabase (PostgreSQL)                     |
| Auth        | Supabase Auth (email/magic link)          |
| LLM         | Anthropic Claude API (claude-sonnet-4-20250514) |
| Styling     | Tailwind CSS + CSS Variables              |
| State       | React `useState` + SWR for fetching       |
| Deployment  | Vercel                                    |

---

## Folder Structure

```
morpheus/
├── app/
│   ├── layout.tsx              # Root layout, fonts, globals
│   ├── page.tsx                # Landing page (later)
│   ├── chat/
│   │   └── page.tsx            # Main chat UI  ← port index.html here
│   ├── history/
│   │   └── page.tsx            # Past dream sessions
│   └── api/
│       ├── analyze/
│       │   └── route.ts        # POST — LLM analysis endpoint
│       └── dreams/
│           ├── route.ts        # GET (list) · POST (save)
│           └── [id]/
│               └── route.ts    # GET · DELETE single dream
├── components/
│   ├── ChatInterface.tsx       # Main chat shell
│   ├── MessageBubble.tsx       # User + AI bubbles
│   ├── DreamInput.tsx          # Textarea + send button
│   ├── ArchetypeTags.tsx       # Gold archetype chips
│   ├── TypingIndicator.tsx     # Animated dots
│   └── EmptyState.tsx          # Prompt chips, intro
├── lib/
│   ├── supabase.ts             # Supabase client (browser)
│   ├── supabase-server.ts      # Supabase client (server)
│   └── prompts.ts              # Jung system prompt (see PROMPTS.md)
└── types/
    └── dream.ts                # TypeScript interfaces
```

---

## API Routes

### `POST /api/analyze`

Accepts the conversation history + new dream text, returns LLM analysis.

```ts
// app/api/analyze/route.ts
import Anthropic from '@anthropic-ai/sdk';
import { JUNG_SYSTEM_PROMPT } from '@/lib/prompts';

const client = new Anthropic(); // uses ANTHROPIC_API_KEY env var

export async function POST(req: Request) {
  const { messages, dreamId } = await req.json();

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    system: JUNG_SYSTEM_PROMPT,
    messages: messages, // [{ role: 'user'|'assistant', content: string }]
  });

  const text = response.content[0].type === 'text'
    ? response.content[0].text
    : '';

  // Extract archetypes from response (or use structured output — see PROMPTS.md)
  const archetypes = extractArchetypes(text);

  return Response.json({ text, archetypes });
}

function extractArchetypes(text: string): string[] {
  // Simple regex pass — replace with structured JSON output (see PROMPTS.md)
  const match = text.match(/\*\*(The [A-Z][a-z]+(?:\s[A-Z][a-z]+)*)\*\*/g);
  return match ? [...new Set(match.map(m => m.replace(/\*\*/g, '')))] : [];
}
```

---

### `POST /api/dreams` — Save dream + analysis

```ts
// app/api/dreams/route.ts
import { createServerClient } from '@/lib/supabase-server';

export async function POST(req: Request) {
  const { dreamText, analysisText, archetypes, sessionId } = await req.json();

  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('dreams')
    .insert({
      dream_text:    dreamText,
      analysis_text: analysisText,
      archetypes:    archetypes,   // text[]
      session_id:    sessionId,
    })
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ dream: data });
}

export async function GET(req: Request) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('dreams')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ dreams: data });
}
```

---

## Environment Variables

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # server-side only
ANTHROPIC_API_KEY=sk-ant-...
```

---

## TypeScript Types

```ts
// types/dream.ts
export interface Dream {
  id: string;
  user_id?: string;
  session_id: string;
  dream_text: string;
  analysis_text: string;
  archetypes: string[];
  mood?: string;
  created_at: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AnalysisResponse {
  text: string;
  archetypes: string[];
  symbols?: string[];
  mood?: string;
}
```

---

## Supabase Client Setup

```ts
// lib/supabase.ts  (browser)
import { createBrowserClient } from '@supabase/ssr';

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

```ts
// lib/supabase-server.ts  (server components / route handlers)
import { createServerClient as _create, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export function createServerClient() {
  const cookieStore = cookies();
  return _create(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value; },
        set(name: string, value: string, options: CookieOptions) { cookieStore.set({ name, value, ...options }); },
        remove(name: string, options: CookieOptions) { cookieStore.set({ name, value: '', ...options }); },
      },
    }
  );
}
```

---

## Next Steps Checklist

- [ ] `npx create-next-app@latest morpheus` — init project  
- [ ] Install deps: `@anthropic-ai/sdk @supabase/supabase-js @supabase/ssr`  
- [ ] Run SQL from `SCHEMA.md` in Supabase SQL editor  
- [ ] Add `.env.local` with all keys  
- [ ] Port `index.html` into `app/chat/page.tsx` as React component  
- [ ] Wire up `POST /api/analyze` → replace `mockAnalyze()` in chat  
- [ ] Wire up `POST /api/dreams` to save after each analysis  
- [ ] Add Supabase Auth (optional for v1 — store by `localStorage` session ID first)  
- [ ] Build `/history` page with dream cards  
- [ ] Build landing page (`/`)  
