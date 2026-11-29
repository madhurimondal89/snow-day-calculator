import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') || '';

  // Skip redirects on local development hosts
  if (
    host.startsWith('localhost') ||
    host.startsWith('127.0.0.1') ||
    host.endsWith('.local')
  ) {
    return NextResponse.next();
  }

  const proto = req.headers.get('x-forwarded-proto') || req.nextUrl.protocol.replace(':', '');
  const isWww = host.startsWith('www.');
  const isHttp = proto === 'http';

  if (isWww || isHttp) {
    const targetUrl = new URL(req.nextUrl.pathname + req.nextUrl.search, 'https://snowdaycalculatorfree.com');
    return NextResponse.redirect(targetUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.svg|ads.txt|robots.txt|sitemap.xml|llms.txt|llms-full.txt).*)',
  ],
};
