import { NextResponse, type NextRequest } from "next/server";

// Tiếng Anh (mặc định) nằm ở đường dẫn gốc (/library), tiếng Việt dưới /vi (/vi/library).
// Bên trong, mọi trang nằm dưới app/[lang], nên đường dẫn gốc được viết lại thành /en/...
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/vi" || pathname.startsWith("/vi/")) return;
  const url = request.nextUrl.clone();
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next|api|faces|.*\\..*).*)"] };
