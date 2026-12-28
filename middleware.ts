import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Admin panel and user login/signup are not currently used by this business
// and have been fully disabled at the edge (returns 404 for every request,
// including the underlying auth/API routes) to remove unnecessary attack
// surface. Delete this block and restore the previous NextAuth-based
// middleware if these features are needed again in the future.
const disabledPathPrefixes = [
  "/admin",
  "/login",
  "/signup",
  "/dashboard",
  "/api/auth",
  "/api/users",
];

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isDisabled = disabledPathPrefixes.some(
    (p) => path === p || path.startsWith(p + "/")
  );

  if (isDisabled) {
    return new NextResponse(null, { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/login",
    "/signup",
    "/dashboard/:path*",
    "/api/auth/:path*",
    "/api/users/:path*",
  ],
};
