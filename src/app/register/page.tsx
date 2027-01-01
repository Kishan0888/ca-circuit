'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { User } from '@/types';
import { ENTITY_TYPES, INDUSTRIES, STATES } from '@/constants';
import { FormError, SelectField, TextField } from '@/components/site/Field';
import { btnBrand, btnInk, container } from '@/components/site/styles';

type Path = 'ca' | 'company';

const PATHS: { id: Path; title: string; text: string }[] = [
  { id: 'ca', title: 'Join as a CA', text: 'For Chartered Accountants in practice or industry.' },
  { id: 'company', title: 'Register your Company', text: 'For companies, LLPs, firms, proprietorships and startups.' },
];

function RegisterContent() {
  const router = useRouter();
  const as = useSearchParams().get('as');
  const path: Path | null = as === 'ca' || as === 'company' ? as : null;
  const { register, user, userData, loading } = useAuth();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (!loading && user && userData) {
      router.push(userData.role === 'admin' ? '/admin' : '/dashboard');
    }
  }, [user, userData, loading, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!path) return;
    setError('');

    const form = new FormData(e.currentTarget);
    const get = (key: string) => String(form.get(key) ?? '').trim();
    const password = String(form.get('password') ?? '');

    if (password.length < 6) {
      setError('Use a password with at least 6 characters.');
      return;
    }
    if (password !== String(form.get('confirmPassword') ?? '')) {
      setError('The two passwords do not match. Enter the same password in both boxes.');
      return;
    }

    const keys =
      path === 'company'
        ? ['companyName', 'entityType', 'registrationNumber', 'industry', 'city', 'state', 'website', 'designation', 'phone', 'lookingTo']
        : ['membershipNumber', 'city', 'state', 'phone'];
    // Firestore rejects undefined, so only filled-in fields are saved.
    const profile = Object.fromEntries(
      keys.map((key) => [key, get(key)]).filter(([, value]) => value !== '')
    ) as Partial<User>;

    setSaving(true);
    const result = await register(get('email'), password, get('name'), path === 'ca' ? 'ca' : 'registered', {
      ...profile,
      accountType: path,
    });
    if (!result.success) {
      setError(result.error || 'Your account was not created. Check your details and try again.');
      setSaving(false);
    }
  };

  const company = path === 'company';

  return (
    <div className={`${container} max-w-3xl py-12 lg:py-16`}>
      <h1 className="text-4xl font-bold text-heading sm:text-5xl">Join The Consortium</h1>
      <p className="mt-3 text-lg">
        Already have an account?{' '}
        <Link href="/login" className="font-semibold text-brand underline underline-offset-4">
          Log in
        </Link>
      </p>

      <nav aria-label="Account type" className="mt-8 grid gap-3 sm:grid-cols-2">
        {PATHS.map((p) => (
          <Link
            key={p.id}
            href={`/register?as=${p.id}`}
            replace
            scroll={false}
            aria-current={path === p.id ? 'true' : undefined}
            className={`rounded-md border-2 p-5 transition-colors ${
              path === p.id
                ? p.id === 'ca'
                  ? 'border-brand bg-brand text-white'
                  : 'border-primary bg-primary text-white'
                : 'border-border text-foreground hover:border-primary'
            }`}
          >
            <span className={`block text-xl font-bold ${path === p.id ? '' : 'text-heading'}`}>{p.title}</span>
            <span className="mt-1 block">{p.text}</span>
          </Link>
        ))}
      </nav>

      {path && (
        <form key={path} onSubmit={handleSubmit} className="mt-10 space-y-10">
          {company && (
            <fieldset className="grid gap-5 sm:grid-cols-2">
              <legend className="mb-5 text-2xl font-bold text-heading">Company</legend>
              <div className="sm:col-span-2">
                <TextField id="companyName" label="Company name" autoComplete="organization" required />
              </div>
              <SelectField id="entityType" label="Entity type" options={ENTITY_TYPES} required />
              <TextField id="registrationNumber" label="CIN, LLPIN or GSTIN" hint="Helps our team verify your company." />
              <SelectField id="industry" label="Industry" options={INDUSTRIES} required />
              <TextField id="website" label="Website" type="url" placeholder="https://" autoComplete="url" />
              <TextField id="city" label="City" required />
              <SelectField id="state" label="State" options={STATES} required />
              <div className="sm:col-span-2">
                <SelectField
                  id="lookingTo"
                  label="Looking to"
                  required
                  options={[
                    { value: 'share', label: 'Share opportunities' },
                    { value: 'explore', label: 'Explore opportunities' },
                    { value: 'both', label: 'Both' },
                  ]}
                />
              </div>
            </fieldset>
          )}

          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-5 text-2xl font-bold text-heading">{company ? 'Authorised person' : 'Your details'}</legend>
            <TextField id="name" label="Full name" autoComplete="name" required />
            {company ? (
              <TextField id="designation" label="Designation" autoComplete="organization-title" required />
            ) : (
              <TextField id="membershipNumber" label="ICAI membership number" hint="Helps our team verify your profile." />
            )}
            <TextField id="email" label={company ? 'Work email' : 'Email'} type="email" autoComplete="email" required />
            <TextField id="phone" label="Mobile" type="tel" autoComplete="tel" required={company} />
            {!company && (
              <>
                <TextField id="city" label="City" />
                <SelectField id="state" label="State" options={STATES} />
              </>
            )}
            <TextField id="password" label="Password" type="password" autoComplete="new-password" hint="At least 6 characters." required />
            <TextField id="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" required />
          </fieldset>

          {company && (
            <label className="flex items-start gap-3 leading-relaxed">
              <input type="checkbox" required className="mt-1 size-5 shrink-0 accent-[#A3182F]" />
              <span>I am authorised to register this company, and the details I have given are accurate.</span>
            </label>
          )}

          {error && <FormError>{error}</FormError>}

          <button type="submit" disabled={saving} className={`${company ? btnInk : btnBrand} w-full disabled:opacity-60 sm:w-auto`}>
            {saving ? 'Creating your account…' : company ? 'Register Company' : 'Join as a CA'}
          </button>
        </form>
      )}
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense>
      <RegisterContent />
    </Suspense>
  );
}
