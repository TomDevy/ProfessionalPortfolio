import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The old Vercel production alias is still indexed by Google and still returns
// 200. Permanently redirect it to the custom domain so search signals and
// visitors consolidate onto one hostname.
const LEGACY_HOSTS = new Set(["emmanuel-a-xi.vercel.app"]);
const PRIMARY_ORIGIN = "https://www.emmanuelagboola.com";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0].toLowerCase();

  if (host && LEGACY_HOSTS.has(host)) {
    const target = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      PRIMARY_ORIGIN,
    );
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
