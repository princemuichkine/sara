import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0] ?? "";
  if ((host === "sara.africa" || host === "www.sara.africa") && request.nextUrl.pathname === "/") {
    return NextResponse.rewrite(new URL("/sara", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/",
};
