// =====================================
// ROUTE HANDLERS
// =====================================

// route.ts creates an API. The name of the function is the HTTP method: GET, POST, DELETE...
// Request and Response are the same web standards that you know from fetch (JavaScript ch37, ch45).
// Test it: http://localhost:3000/api/players?team=Town

import { getPlayers } from "@/lib/data";

export async function GET(request: Request) {
  const team = new URL(request.url).searchParams.get("team") ?? undefined;
  return Response.json({ data: await getPlayers(team) });
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null || !("name" in body) || typeof body.name !== "string") {
    return Response.json({ error: { code: "VALIDATION", message: "Name is required" } }, { status: 422 });
  }
  return Response.json({ id: "4", name: body.name }, { status: 201 }); // not saved, only an example
}
