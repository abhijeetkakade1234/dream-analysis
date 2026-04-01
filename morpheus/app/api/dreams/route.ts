import { createSupabaseServerClient } from "@/lib/supabase-server";

interface SaveDreamBody {
  dreamText: string;
  analysisText: string;
  archetypes?: string[];
  symbols?: string[];
  mood?: string;
  sessionId?: string;
}

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;
    const url = new URL(request.url);
    const requestedSessionId = url.searchParams.get("sessionId");

    let query = supabase
      .from("dreams")
      .select("*")
      .order("created_at", { ascending: false });

    if (userId) {
      query = query.eq("user_id", userId);
    } else if (requestedSessionId) {
      query = query.eq("session_id", requestedSessionId);
    }

    const { data, error } = await query.limit(100);

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ dreams: data ?? [] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SaveDreamBody;

    if (!body.dreamText?.trim()) {
      return Response.json({ error: "dreamText is required" }, { status: 400 });
    }

    const supabase = await createSupabaseServerClient();
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;

    let sessionId = body.sessionId;

    if (sessionId) {
      const { data: existingSession } = await supabase
        .from("sessions")
        .select("id")
        .eq("id", sessionId)
        .maybeSingle();

      if (!existingSession) {
        await supabase.from("sessions").insert({
          id: sessionId,
          user_id: userId,
        });
      }
    } else {
      const { data: newSession, error: sessionError } = await supabase
        .from("sessions")
        .insert({ user_id: userId })
        .select("id")
        .single();

      if (sessionError) {
        return Response.json({ error: sessionError.message }, { status: 500 });
      }

      sessionId = newSession.id;
    }

    const { data, error } = await supabase
      .from("dreams")
      .insert({
        dream_text: body.dreamText,
        analysis_text: body.analysisText ?? "",
        archetypes: body.archetypes ?? [],
        symbols: body.symbols ?? [],
        mood: body.mood ?? null,
        session_id: sessionId,
        user_id: userId,
      })
      .select("*")
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ dream: data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
