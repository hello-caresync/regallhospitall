import { NextResponse, type NextRequest } from 'next/server';

import { createNextMiddlewareSupabaseClient } from './supabase';

const PROTECTED_PREFIXES = ['/admin', '/dashboard', '/hospital', '/vendor', '/patient', '/manager'];

export async function nexoraAuthMiddleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = await createNextMiddlewareSupabaseClient(request, response);
  await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  if (isProtected && pathname !== '/login') {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user && !pathname.startsWith('/login')) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = '/login';
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const nexoraMiddlewareConfig = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
