'use client';

import { useState } from 'react';
import { CONTACT_INFO } from '@/constants';
import { contactService } from '@/services/contact.service';
import { FormError, TextArea, TextField } from '@/components/site/Field';
import { btnBrand, container, h1, lead } from '@/components/site/styles';

const HOURS = [
  ['Monday to Friday', '9:00 AM to 6:00 PM'],
  ['Saturday', '10:00 AM to 4:00 PM'],
  ['Sunday', 'Closed'],
];

export default function ContactPage() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const get = (key: string) => String(form.get(key) ?? '').trim();
    setState('sending');
    const result = await contactService.sendMessage({
      name: get('name'),
      email: get('email'),
      subject: get('subject'),
      message: get('message'),
    });
    setState(result.success ? 'sent' : 'failed');
  };

  return (
    <div className={`${container} py-14 lg:py-20`}>
      <h1 className={h1}>Contact us</h1>
      <p className={`${lead} mt-6`}>Questions about joining, posting or verification? Write to us or call.</p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="space-y-8 text-lg">
          <dl className="space-y-5">
            <div>
              <dt className="font-semibold text-heading">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT_INFO.email}`} className="break-words text-brand underline underline-offset-4">
                  {CONTACT_INFO.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-heading">Phone</dt>
              <dd>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="text-brand underline underline-offset-4">
                  {CONTACT_INFO.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-heading">Address</dt>
              <dd>{CONTACT_INFO.address}</dd>
            </div>
          </dl>
          <div>
            <h2 className="font-semibold text-heading">Business hours</h2>
            <dl className="mt-2 border-t border-border">
              {HOURS.map(([day, time]) => (
                <div key={day} className="flex justify-between gap-4 border-b border-border py-2.5 text-base">
                  <dt>{day}</dt>
                  <dd className="font-medium text-heading">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {state === 'sent' ? (
          <div role="status" className="self-start border-l-4 border-accent bg-muted p-8">
            <h2 className="text-2xl font-bold text-heading">Message sent</h2>
            <p className="mt-2 text-lg">Thank you for writing. Our team will reply by email.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <TextField id="name" label="Name" autoComplete="name" required />
            <TextField id="email" label="Email" type="email" autoComplete="email" required />
            <div className="sm:col-span-2">
              <TextField id="subject" label="Subject" required />
            </div>
            <div className="sm:col-span-2">
              <TextArea id="message" label="Message" required />
            </div>
            {state === 'failed' && (
              <div className="sm:col-span-2">
                <FormError>Your message was not sent. Try again, or email {CONTACT_INFO.email}.</FormError>
              </div>
            )}
            <button type="submit" disabled={state === 'sending'} className={`${btnBrand} disabled:opacity-60 sm:justify-self-start`}>
              {state === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
