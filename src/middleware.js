// middleware.js
import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

export async function middleware(request) {
  // Create an object to hold the response; Next.js requires a response object
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Create a Supabase client configured to use cookies
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        get(name) {
          return request.cookies.get(name)?.value;
        },
        set(name, value, options) {
          response.cookies.set(name, value, options);
        },
        remove(name, options) {
          response.cookies.set(name, '', options);
        },
      },
    }
  );

  // Refresh session if expired - this is key for Server Components
  // It exchanges the refresh token and sets new access and refresh tokens
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const publicPaths = ['/login', '/signup', '/forgot-password'];
  const { pathname } = request.nextUrl;

  // If there's no session and the path is not public, redirect to login
  if (!session && !publicPaths.includes(pathname)) {
    const url = new URL('/login', request.url);
    return NextResponse.redirect(url);
  }

  // If there is a session and the path is a public auth path, redirect to dashboard
  if (session && publicPaths.includes(pathname)) {
    const url = new URL('/dashboard', request.url);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
