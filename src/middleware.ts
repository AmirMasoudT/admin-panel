import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getSession } from "./utils/authSessions";

export async function middleware(request: NextRequest) {
  // Add a new header x-current-path which passes the path to downstream components
  const pathname = request.nextUrl.pathname;
  const headers = new Headers(request.headers);
  headers.set("x-current-path", pathname);

  if (pathname != "/login") {
    const token = await getSession("access_token");
    if (token.length === 0) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = `back-url=${request.nextUrl.pathname}`;
      return NextResponse.redirect(loginUrl);
    }

    const validateTokeUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/${process.env.NEXT_PUBLIC_API_VERSION}/Accounts/validate-token`;
    const res = await fetch(validateTokeUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    //validate token if not valid
    if (res.status != 200) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.search = `back-url=${request.nextUrl.pathname}`;
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    // match all routes except static files and APIs
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
