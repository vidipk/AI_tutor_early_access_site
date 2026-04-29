'use client';

import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

type FormState = {
  fullName: string;
  email: string;
  examTimeline: string;
  targetBand: string;
  phone: string;
};

const initialState: FormState = {
  fullName: '',
  email: '',
  examTimeline: '',
  targetBand: '',
  phone: '',
};

export default function WaitlistForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const isValid = useMemo(() => {
    return form.fullName.trim().length > 1 && /\S+@\S+\.\S+/.test(form.email.trim());
  }, [form]);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid || status === 'submitting') return;

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          source: 'Skillentia AI Tutor landing page',
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.message || 'Something went wrong while saving your details.');
      }

      setStatus('success');
      setMessage(data.message || 'Thanks. You are on the early access list.');
      setForm(initialState);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unable to submit the form right now.';
      setStatus('error');
      setMessage(errorMessage);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-8">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-100/80 blur-3xl" />
      <div className="relative">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">Waitlist</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-slate-950">Request early access</h3>
          <p className="mt-3 text-base leading-7 text-slate-600">
            Leave your details and we will share launch updates, early access information, and product availability.
          </p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Full name
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                placeholder="Your name"
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="name@example.com"
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
                required
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Exam timeline
              <select
                value={form.examTimeline}
                onChange={(e) => update('examTimeline', e.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
              >
                <option value="">Select timeline</option>
                <option value="within-30-days">Within 30 days</option>
                <option value="1-3-months">1–3 months</option>
                <option value="3-6-months">3–6 months</option>
                <option value="exploring">Just exploring</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Target band
              <select
                value={form.targetBand}
                onChange={(e) => update('targetBand', e.target.value)}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
              >
                <option value="">Select target band</option>
                <option value="6.0">6.0</option>
                <option value="6.5">6.5</option>
                <option value="7.0">7.0</option>
                <option value="7.5">7.5</option>
                <option value="8.0+">8.0+</option>
              </select>
            </label>
          </div>

          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Phone number <span className="text-slate-400">(optional)</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="For launch updates if needed"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white"
            />
          </label>

          <button
            type="submit"
            disabled={!isValid || status === 'submitting'}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-[0_14px_40px_rgba(59,130,246,0.24)] transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Start IELTS Prep
          </button>
        </form>

        {status !== 'idle' ? (
          <div
            className={`mt-5 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${
              status === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : status === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {status === 'success' ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> : null}
            {status === 'error' ? <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" /> : null}
            <span>{message}</span>
          </div>
        ) : null}

        <p className="mt-4 text-xs leading-6 text-slate-500">
          We only use this information for early access, launch communication, and product updates.
        </p>
      </div>
    </div>
  );
}
