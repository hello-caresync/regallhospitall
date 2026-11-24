import type { AuthSignInResult } from '../types/nexora-session';

export type SignInActionInput = {
  email: string;
  password: string;
  redirectTo?: string | null;
};

/** Factory for app-level Server Actions — define 'use server' in the consuming app file */
export function createSignInAction(
  signInFn: (input: SignInActionInput) => Promise<AuthSignInResult>,
) {
  return async function signInAction(input: SignInActionInput): Promise<AuthSignInResult> {
    return signInFn(input);
  };
}
