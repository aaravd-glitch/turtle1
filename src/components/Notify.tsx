import { useState } from 'react';
import { Bell, CheckCircle2, Instagram, Loader2, Mail, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function detectType(value: string): 'email' | 'instagram' {
  return EMAIL_RE.test(value.trim()) ? 'email' : 'instagram';
}

export default function Notify() {
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = contact.trim();

    if (!value) {
      setStatus('error');
      setMessage('Please enter your email or Instagram handle.');
      return;
    }

    const contactType = detectType(value);

    if (contactType === 'instagram' && !/^@?[a-zA-Z0-9._]{1,30}$/.test(value)) {
      setStatus('error');
      setMessage('That Instagram handle doesn\u2019t look right. Try something like @turtle.club');
      return;
    }

    setStatus('submitting');
    setMessage('');

    const { error } = await supabase
      .from('subscriber_signups')
      .insert({ contact: value, contact_type: contactType });

    if (error) {
      setStatus('error');
      setMessage('Something went wrong on our end. Please try again in a moment.');
      return;
    }

    setStatus('success');
    setMessage(
      contactType === 'email'
        ? 'You\u2019re on the list! We\u2019ll email you when the next ripple begins.'
        : 'You\u2019re on the list! We\u2019ll reach out on Instagram soon.'
    );
    setContact('');
  };

  return (
    <section
      id="notify"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-turtle-900/40 to-night-900 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-turtle-400/40 to-transparent" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10">
          <Bell size={28} className="text-turtle-400" />
        </div>

        <h2 className="mt-8 font-heading text-3xl sm:text-5xl font-bold text-white text-balance">
          Get Notified
        </h2>
        <p className="mt-5 text-lg text-slate-300 leading-relaxed">
          Drop your email or Instagram handle and be the first to hear about
          new events, meetups and everything The T.U.R.T.L.E. does next.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              {status === 'submitting' ? null : contact.includes('@') && EMAIL_RE.test(contact.trim()) ? (
                <Mail size={18} />
              ) : (
                <Instagram size={18} />
              )}
            </span>
            <input
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                if (status === 'error' || status === 'success') setStatus('idle');
              }}
              placeholder="you@example.com or @yourhandle"
              disabled={status === 'submitting'}
              className="w-full rounded-full bg-white/5 border border-white/15 pl-12 pr-5 py-3.5 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-turtle-400/60 focus:border-turtle-400/60 transition-colors disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-turtle-500 px-8 py-3.5 font-heading font-semibold text-night-900 hover:bg-turtle-400 hover:scale-[1.03] transition-all disabled:opacity-60 disabled:hover:scale-100 shadow-lg shadow-turtle-500/25"
          >
            {status === 'submitting' ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Bell size={18} />
            )}
            {status === 'submitting' ? 'Joining…' : 'Notify Me'}
          </button>
        </form>

        {status === 'success' && (
          <p className="mt-5 inline-flex items-center gap-2 text-turtle-300 text-sm">
            <CheckCircle2 size={16} />
            {message}
          </p>
        )}
        {status === 'error' && (
          <p className="mt-5 inline-flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle size={16} />
            {message}
          </p>
        )}

        <p className="mt-6 text-xs text-slate-500">
          No spam, ever — just the occasional update when something's happening.
        </p>
      </div>
    </section>
  );
}
