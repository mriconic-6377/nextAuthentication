import { url } from "inspector";
import { NextRequest, NextResponse } from "next/server";
export async function middleware(request: NextRequest){
    const path = request.nextUrl.pathname
    const pathStatus = path === '/login' || path === '/signUp'
    const token = request.cookies.get('token')?.value || ''
    if (pathStatus && token) {
        return NextResponse.redirect(new URL('/', request.url))
    }
    if (!pathStatus && !token) {
        return NextResponse.redirect(new URL('/login', request.url))
    }
}
export const config = {
    matcher: [
        '/',
        '/login',
        '/signUp',
        '/profile'

    ]

} 