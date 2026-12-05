import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request) {
  return updateSession(request);
}

// Only the admin area is checked.
export const config = {
  matcher: ["/admin/:path*"],
};