import { auth } from "@/auth"
import { NextResponse } from "next/server"

const protectedRoutes = ["/cart", "/wishlist", "/profile", "/orders", "/checkout"]

export default auth((req) => {
  const isProtected = protectedRoutes.some((route) =>
    req.nextUrl.pathname.startsWith(route)
  )
  if (isProtected && !req.auth) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  if ((req.nextUrl.pathname === "/login" || req.nextUrl.pathname === "/register") && req.auth) {
    return NextResponse.redirect(new URL("/", req.url))
  }
  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
}
