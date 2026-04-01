import { createSupabaseServerClient } from "@/lib/supabase-server";

interface SessionSummary {
  id: string;
  title: string;
  lastMessageAt: string;
}

export async function GET(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const { data: authData } = await supabase.auth.getUser();
    const userId = authData.user?.id ?? null;
    const url = new URL(request.url);
    const ids = (url.searchParams.get("ids") ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);

    let query = supabase
      .from("dreams")
      .select("session_id, dream_text, created_at")
      .order("created_at", { ascending: false });

    if (userId) {
      query = query.eq("user_id", userId);
    } else if (ids.length > 0) {
      query = query.in("session_id", ids);
    } else {
      return Response.json({ sessions: [] });
    }

    const { data, error } = await query.limit(300);

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    const seen = new Set<string>();
    const sessions: SessionSummary[] = [];

    for (const row of data ?? []) {
      if (seen.has(row.session_id)) continue;
      seen.add(row.session_id);
      sessions.push({
        id: row.session_id,
        title: row.dream_text.slice(0, 44),
        lastMessageAt: row.created_at,
      });
    }

    return Response.json({ sessions });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
