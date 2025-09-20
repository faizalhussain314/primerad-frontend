import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Define route patterns
const protectedRoutePatterns = [
  '/dashboard',
  '/enrolled-programs',
  '/certificates',
  '/profile',
  '/settings',
  // Add more protected routes as needed
];

const authRoutePatterns = [
  '/auth/login',
  '/auth/signup',
  '/auth/forgot-password',
];

const publicRoutePatterns = [
  '/',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/public',
];

function isProtectedRoute(pathname: string): boolean {
  return protectedRoutePatterns.some(pattern => pathname.startsWith(pattern));
}

function isAuthRoute(pathname: string): boolean {
  return authRoutePatterns.some(pattern => pathname.startsWith(pattern));
}

function isPublicRoute(pathname: string): boolean {
  return publicRoutePatterns.some(pattern => 
    pathname === pattern || pathname.startsWith(pattern)
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Skip middleware for API routes, static files, and assets
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.includes('/public/') ||
    pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/)
  ) {
    return NextResponse.next();
  }

  console.log('🔍 Middleware checking:', pathname);

  // Check route types
  const isProtected = isProtectedRoute(pathname);
  const isAuth = isAuthRoute(pathname);
  const isPublic = isPublicRoute(pathname);

  // Get auth token from cookie
  const accessToken = request.cookies.get('accessToken')?.value;
  const hasAuthToken = !!accessToken;

  console.log('🛡️ Route analysis:', { 
    pathname,
    isProtected, 
    isAuth, 
    isPublic, 
    hasAuthToken 
  });

  // Handle protected routes
  if (isProtected && !hasAuthToken) {
    console.log('🚫 Redirecting to login - protected route without token');
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Handle auth routes when already authenticated
  if (isAuth && hasAuthToken) {
    console.log('✅ Already authenticated - redirecting from auth page');
    const redirectTo = request.nextUrl.searchParams.get('redirect');
    const targetUrl = redirectTo && redirectTo.startsWith('/') ? redirectTo : '/dashboard';
    return NextResponse.redirect(new URL(targetUrl, request.url));
  }

  console.log('✅ Allowing access to:', pathname);
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
};
