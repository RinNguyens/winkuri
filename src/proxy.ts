import { NextResponse, type NextRequest } from "next/server";

// Tiếng Việt nằm ở đường dẫn gốc (/library), tiếng Anh dưới /en (/en/library).
// Bên trong, mọi trang nằm dưới app/[lang], nên đường dẫn gốc được viết lại thành /vi/...
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/en" || pathname.startsWith("/en/")) return;
  const url = request.nextUrl.clone();
  if (pathname === "/vi" || pathname.startsWith("/vi/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }
  url.pathname = `/vi${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next|api|faces|.*\\..*).*)"] };
