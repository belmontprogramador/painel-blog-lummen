import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("blog_author_token")?.value;
  const pathname = request.nextUrl.pathname;

  // ✅ TODAS as rotas protegidas (incluindo criação de autor)
  const protectedRoutes = ["/dashboard", "/post", "/blog-authors"];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/post/:path*",
    "/blog-authors/:path*", // ✅ AGORA PROTEGIDO
  ],
};
