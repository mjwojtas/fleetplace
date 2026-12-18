import { NextResponse, type NextRequest } from "next/server";
import { isAuthorized } from "@/lib/basicAuth";

// Closed test: every page and API route asks for the shared password (SITE_PASSWORD),
// and nothing may be indexed by search engines.
export function proxy(request: NextRequest) {
  if (!isAuthorized(request.headers.get("authorization"), process.env.SITE_PASSWORD)) {
    return new NextResponse("Wersja testowa. Podaj hasło otrzymane od zespołu FleetPlace.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="FleetPlace test", charset="UTF-8"',
        "X-Robots-Tag": "noindex, nofollow",
        "content-type": "text/plain; charset=utf-8",
      },
    });
  }
  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
