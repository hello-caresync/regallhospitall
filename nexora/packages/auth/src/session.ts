import type { AuthSession, NexoraServiceContext, NexoraServiceContextInput } from '@nexora/types';
import type { ServiceResult } from '@nexora/types';
import { generateCorrelationId, ok } from '@nexora/shared';

export async function verifyActorSession(
  ctx: NexoraServiceContext,
): Promise<ServiceResult<AuthSession>> {
  if (!ctx.actorUserId) {
    return { ok: false, error: 'Missing actorUserId', code: 'AUTH_ACTOR_REQUIRED' };
  }

  if (ctx.supabase) {
    const { data, error } = await ctx.supabase.auth.getUser();
    if (error || !data.user) {
      return { ok: false, error: error?.message ?? 'Unauthenticated', code: 'AUTH_INVALID' };
    }
    return ok({
      userId: data.user.id,
      role: (data.user.app_metadata?.role as string) ?? 'unknown',
      tenantId: ctx.tenantId,
    });
  }

  return ok({ userId: ctx.actorUserId, role: 'system', tenantId: ctx.tenantId });
}

export function createServiceContext(input: NexoraServiceContextInput): NexoraServiceContext {
  return {
    actorUserId: input.actorUserId,
    tenantId: input.tenantId,
    sourceApp: input.sourceApp,
    correlationId: input.correlationId ?? generateCorrelationId(),
    supabase: input.supabase,
  };
}
