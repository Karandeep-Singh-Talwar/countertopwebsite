'use client';

import React, { useState } from 'react';
import { BUSINESS_TYPES, VOLUME_OPTIONS } from './content';

interface TradeForm {
  company: string;
  name: string;
  email: string;
  phone: string;
  businessType: string;
  volume: string;
  notes: string;
}

type FieldErrors = Partial<Record<keyof TradeForm, string>>;

const EMPTY_FORM: TradeForm = {
  company: '',
  name: '',
  email: '',
  phone: '',
  businessType: BUSINESS_TYPES[0],
  volume: VOLUME_OPTIONS[1],
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: TradeForm): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.company.trim()) errors.company = 'Write the name of your company.';
  if (!form.name.trim()) errors.name = 'Write the name of the person we should reply to.';
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Write an email address we can reply to, like name@company.com.';
  return errors;
}

const inputClass =
  'w-full bg-white border border-[#1A1A1A]/15 px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#766A60] focus:outline-none focus:border-[#1A1A1A] transition-colors';
const labelClass = 'block text-xs uppercase tracking-[0.18em] text-[#1A1A1A] font-medium mb-2';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs text-red-800">
      {message}
    </p>
  );
}

/** Trade account request. Posts to /api/quote and confirms only after the server accepts it. */
export function TradeAccountForm() {
  const [form, setForm] = useState<TradeForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [sentTo, setSentTo] = useState('');

  const update = (field: keyof TradeForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          sqFt: 0,
          materialName: 'Trade account request',
          edgeProfile: 'n/a',
          addons: [`Company: ${form.company.trim()}`, `Business: ${form.businessType}`, `Volume: ${form.volume}`],
          totalEstimate: 0,
          notes: form.notes.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setSentTo(form.email.trim());
      setForm(EMPTY_FORM);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section id="trade-account" className="scroll-mt-32 w-full bg-[#FAF8F5] py-24 md:py-32 border-t border-[#1A1A1A]/10">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05]">
            Open a trade <span className="italic font-light text-bronze">account</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#59534E] max-w-md">
            Tell us about your business and the volume you expect. We reply within one business day with trade pricing for
            the designs you need.
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === 'sent' ? (
            <div role="status" className="bg-white border border-[#1A1A1A]/10 p-10">
              <h3 className="font-serif text-3xl text-[#1A1A1A] tracking-tight">Your trade account request is in.</h3>
              <p className="mt-3 text-sm text-[#59534E] leading-relaxed">
                We reply to {sentTo} within one business day.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-8 inline-flex items-center px-6 py-3 border border-[#1A1A1A]/30 hover:border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="trade-company" className={labelClass}>Company</label>
                <input id="trade-company" type="text" autoComplete="organization" value={form.company} onChange={update('company')}
                  aria-invalid={!!errors.company} aria-describedby={errors.company ? 'trade-company-error' : undefined} className={inputClass} />
                <FieldError id="trade-company-error" message={errors.company} />
              </div>
              <div>
                <label htmlFor="trade-name" className={labelClass}>Your name</label>
                <input id="trade-name" type="text" autoComplete="name" value={form.name} onChange={update('name')}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'trade-name-error' : undefined} className={inputClass} />
                <FieldError id="trade-name-error" message={errors.name} />
              </div>
              <div>
                <label htmlFor="trade-email" className={labelClass}>Email</label>
                <input id="trade-email" type="email" autoComplete="email" value={form.email} onChange={update('email')}
                  aria-invalid={!!errors.email} aria-describedby={errors.email ? 'trade-email-error' : undefined} className={inputClass} />
                <FieldError id="trade-email-error" message={errors.email} />
              </div>
              <div>
                <label htmlFor="trade-phone" className={labelClass}>Phone (optional)</label>
                <input id="trade-phone" type="tel" autoComplete="tel" value={form.phone} onChange={update('phone')} className={inputClass} />
              </div>
              <div>
                <label htmlFor="trade-business" className={labelClass}>Business type</label>
                <select id="trade-business" value={form.businessType} onChange={update('businessType')} className={`${inputClass} cursor-pointer`}>
                  {BUSINESS_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="trade-volume" className={labelClass}>Volume per year</label>
                <select id="trade-volume" value={form.volume} onChange={update('volume')} className={`${inputClass} cursor-pointer`}>
                  {VOLUME_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="trade-notes" className={labelClass}>Projects and designs (optional)</label>
                <textarea id="trade-notes" rows={4} value={form.notes} onChange={update('notes')} className={inputClass} />
              </div>
              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="shimmer-liquid-sheen inline-flex items-center justify-center px-8 py-4 bg-[#1A1A1A] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer disabled:opacity-50"
                >
                  {status === 'sending' ? 'Sending request' : 'Request trade pricing'}
                </button>
                {status === 'failed' && (
                  <p role="alert" className="text-sm text-red-800">
                    The request did not go through. Check your connection and send it again.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
