'use client';

import { useActionState, useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactFormData } from '@/lib/validations/contact';
import { submitContact } from '@/app/contact/actions';

export default function ContactForm() {
  const [serverState, formAction, isPending] = useActionState(submitContact, { success: false, message: '', errors: {} });
  const { register, trigger, reset, formState: { errors: clientErrors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: '' },
    mode: 'onBlur',
  });
  const [initTime, setInitTime] = useState(0);

  useEffect(() => setInitTime(Math.floor(Date.now() / 1000)), []);
  useEffect(() => {
    if (serverState?.success) {
      reset();
      setInitTime(Math.floor(Date.now() / 1000));
    }
  }, [serverState, reset]);

  return (
    <form action={formAction} className="space-y-6 max-w-lg mx-auto relative z-10">
      {serverState?.message && (
        <div className={`p-4 rounded-xl text-sm font-medium backdrop-blur-sm border ${serverState.success ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
          {serverState.message}
        </div>
      )}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="honeypot">Leave blank</label>
        <input id="honeypot" type="text" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>
      
      {/* Hidden explicit timestamp input to bypass FormData injection */}
      <input type="hidden" name="timestamp" value={initTime} />

      <div className="min-h-[100px]">
        <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
        <input disabled={isPending} {...register('name')} className="block w-full rounded-xl bg-[#030712]/50 border-slate-700/60 text-slate-200 placeholder-slate-600 shadow-inner focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 px-4 py-3.5 text-base disabled:opacity-50 transition-all duration-200" placeholder="e.g. John Doe" />
        {(clientErrors.name || serverState?.errors?.name) && <p className="mt-2 text-xs text-rose-400 animate-pulse font-medium">{clientErrors.name?.message || serverState?.errors?.name?.[0]}</p>}
      </div>

      <div className="min-h-[100px]">
        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
        <input type="email" disabled={isPending} {...register('email')} className="block w-full rounded-xl bg-[#030712]/50 border-slate-700/60 text-slate-200 placeholder-slate-600 shadow-inner focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 px-4 py-3.5 text-base disabled:opacity-50 transition-all duration-200" placeholder="hq@yourdomain.com" />
        {(clientErrors.email || serverState?.errors?.email) && <p className="mt-2 text-xs text-rose-400 font-medium">{clientErrors.email?.message || serverState?.errors?.email?.[0]}</p>}
      </div>

      <div className="min-h-[170px]">
        <label className="block text-sm font-medium text-slate-300 mb-2">Secure Message</label>
        <textarea rows={5} disabled={isPending} {...register('message')} className="block w-full rounded-xl bg-[#030712]/50 border-slate-700/60 text-slate-200 placeholder-slate-600 shadow-inner focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 px-4 py-3.5 text-base disabled:opacity-50 transition-all duration-200 resize-none" placeholder="Initiate protocol..." />
        {(clientErrors.message || serverState?.errors?.message) && <p className="mt-2 text-xs text-rose-400 font-medium">{clientErrors.message?.message || serverState?.errors?.message?.[0]}</p>}
      </div>

      <button type="submit" disabled={isPending} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 disabled:from-slate-800 disabled:to-slate-900 disabled:text-slate-500 shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] transition-all duration-300 transform hover:-translate-y-0.5">
        {isPending ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white/70" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Encrypting...
          </>
        ) : (
          <>
            Dispatch Securely
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </>
        )}
      </button>
    </form>
  );
}
