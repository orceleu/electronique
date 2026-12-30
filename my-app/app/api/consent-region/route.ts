import { consentRequired } from "@/app/lib/consent-rules";

export const dynamic = "force-dynamic";

/** Tells the browser whether this visitor must be asked before any tracking. */
export function GET(request: Request) {
  return Response.json(
    { required: consentRequired(request.headers.get("x-vercel-ip-country")) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
