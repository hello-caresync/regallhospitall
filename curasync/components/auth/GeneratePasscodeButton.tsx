'use client';

import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

import { generatePasscodeFromEmail } from '@/lib/auth/passcode-from-email';

export function GeneratePasscodeButton({
  email,
  onGenerate,
  className,
  iconOnly = false,
}: {
  email: string;
  onGenerate: (passcode: string) => void;
  className?: string;
  iconOnly?: boolean;
}) {
  return (
    <button
      type="button"
      title="Generate a passcode from this email"
      onClick={() => {
        const passcode = generatePasscodeFromEmail(email);
        if (!passcode) {
          toast.error('Enter a valid email first. The passcode is built from that email.');
          return;
        }
        onGenerate(passcode);
      }}
      className={
        className ??
        'inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-3 text-[10px] font-bold text-teal-800'
      }
    >
      <Sparkles className="h-3.5 w-3.5" />
      {iconOnly ? <span className="sr-only">Generate</span> : 'Generate'}
    </button>
  );
}
