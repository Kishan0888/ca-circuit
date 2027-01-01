'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { FormError, TextField } from '@/components/site/Field';
import { btnBrand } from '@/components/site/styles';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get('email') ?? '').trim();
    setState('sending');
    const result = await resetPassword(email);
    setState(result.success ? 'sent' : 'failed');
  };

  return (
    <div className="mx-auto w-full max-w-md px-5 py-16">
      <h1 className="text-4xl font-bold text-heading">Reset your password</h1>
      {state === 'sent' ? (
        <p role="status" className="mt-4 text-lg leading-relaxed">
          If that email has an account, a reset link is on its way. Check your inbox and spam folder.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <TextField id="email" label="Email" type="email" autoComplete="email" required />
          {state === 'failed' && <FormError>The reset link was not sent. Check the email address and try again.</FormError>}
          <button type="submit" disabled={state === 'sending'} className={`${btnBrand} w-full disabled:opacity-60`}>
            {state === 'sending' ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
      )}
      <Link href="/login" className="mt-6 inline-block font-semibold text-brand underline underline-offset-4">
        Back to login
      </Link>
    </div>
  );
}
