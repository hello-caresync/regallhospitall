import { nexoraAuthMiddleware, nexoraMiddlewareConfig } from '@nexora/auth/middleware';

export async function middleware(request: import('next/server').NextRequest) {
  return nexoraAuthMiddleware(request);
}

export const config = nexoraMiddlewareConfig;
