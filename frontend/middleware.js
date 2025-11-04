import { NextResponse } from 'next/server';

const PROTECTED = [
  { path: '/admin', roles: ['admin'] },
  { path: '/partner', roles: ['partner', 'admin'] },
  { path: '/agent', roles: ['agent', 'admin'] }
];

export function middleware(req) {
  const { pathname } = req.nextUrl;
  const match = PROTECTED.find(p => pathname.startsWith(p.path));
  if (!match) return NextResponse.next();
  const token = req.cookies.get('ih_token');
  const roleCookie = req.cookies.get('ih_role');
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }
  const role = roleCookie?.value;
  if (role && !match.roles.includes(role)) {
    const url = req.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/admin', '/partner/:path*', '/partner', '/agent/:path*', '/agent']
};


