import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("blog_author_token")?.value;
  const pathname = request.nextUrl.pathname;

  // ✅ TODAS as rotas que existem no SIDEBAR
  const protectedRoutes = [
    "/dashboard",
    "/blog-post",
    "/blog-post/criar",
    "/blog-authors",
    "/blog-authors/criar",
    "/blog-categories",
    "/blog-categories/criar",
  ];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // ✅ Se tentar acessar qualquer rota do sidebar sem token → redireciona
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/blog-post/:path*",
    "/blog-authors/:path*",
    "/blog-categories/:path*",
  ],
};
