#!/bin/bash
set -e

cd /var/www/Eng:Ziad

echo "Creating Next.js Front-End..."
npx -y create-next-app@latest namow-client --ts --tailwind --app --src-dir --eslint --no-import-alias

echo "Frontend Created. Setting up dependencies..."
cd namow-client
npm install react-hook-form @hookform/resolvers zod @tailwindcss/forms

echo "Creating Validation Schema..."
mkdir -p src/lib/validations
cat << 'EOF' > src/lib/validations/contact.ts
import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .regex(/^[a-zA-Z\s\-]+$/, "Name contains invalid characters"),
  email: z.string().email("Invalid email format"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000, "Message is too long"),
  honeypot: z.string().max(0, "Invalid field"),
  timestamp: z.number().int(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
EOF

echo "Creating Server Actions..."
mkdir -p src/app/contact
cat << 'EOF' > src/app/contact/actions.ts
'use server';

import { contactSchema } from '@/lib/validations/contact';

export async function submitContact(prevState: any, formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    honeypot: formData.get('honeypot'),
    timestamp: Number(formData.get('timestamp')),
  };

  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  try {
    const res = await fetch(`${process.env.INTERNAL_API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 429) return { success: false, message: 'Too many requests. Please try again later.' };
      return { success: false, message: 'Failed to complete submission. Try again.' };
    }

    return { success: true, message: 'Message sent securely!' };
  } catch (error) {
    return { success: false, message: 'Platform error occurred. Administrators notified.' };
  }
}
EOF

echo "Creating Contact Form Component..."
mkdir -p src/components/contact
cat << 'EOF' > src/components/contact/ContactForm.tsx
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
    <form action={async (formData) => {
      if (await trigger()) {
        formData.set('timestamp', initTime.toString());
        formAction(formData);
      }
    }} className="space-y-6 max-w-lg mx-auto">
      {serverState?.message && (
        <div className={`p-4 rounded-md text-sm font-medium ${serverState.success ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {serverState.message}
        </div>
      )}

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="honeypot">Leave blank</label>
        <input id="honeypot" type="text" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <div className="min-h-[80px]">
        <label className="block text-sm font-medium text-slate-700">Name</label>
        <input disabled={isPending} {...register('name')} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm disabled:opacity-50" />
        {(clientErrors.name || serverState?.errors?.name) && <p className="mt-1 text-sm text-red-600 animate-pulse">{clientErrors.name?.message || serverState?.errors?.name?.[0]}</p>}
      </div>

      <div className="min-h-[80px]">
        <label className="block text-sm font-medium text-slate-700">Email Workspace</label>
        <input type="email" disabled={isPending} {...register('email')} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm disabled:opacity-50" />
        {(clientErrors.email || serverState?.errors?.email) && <p className="mt-1 text-sm text-red-600">{clientErrors.email?.message || serverState?.errors?.email?.[0]}</p>}
      </div>

      <div className="min-h-[140px]">
        <label className="block text-sm font-medium text-slate-700">Secure Message</label>
        <textarea rows={4} disabled={isPending} {...register('message')} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm disabled:opacity-50" />
        {(clientErrors.message || serverState?.errors?.message) && <p className="mt-1 text-sm text-red-600">{clientErrors.message?.message || serverState?.errors?.message?.[0]}</p>}
      </div>

      <button type="submit" disabled={isPending} className="w-full justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 transition-colors">
        {isPending ? 'Encrypting...' : 'Dispatch Message'}
      </button>
    </form>
  );
}
EOF

echo "Creating Contact Page..."
cat << 'EOF' > src/app/contact/page.tsx
import ContactForm from '@/components/contact/ContactForm';

export const metadata = { title: 'Secure Comms', description: 'Zero Latency Delivery.' };

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Secure Communications</h2>
      </div>
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-10 px-6 shadow-xl sm:rounded-xl border border-slate-100">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
EOF

echo "Configuring Tailwind plugins..."
cat << 'EOF' > tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      animation: { pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' },
      keyframes: { pulse: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '.5' } } },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
export default config;
EOF

echo "Adding Environment Configuration..."
echo "INTERNAL_API_URL=http://127.0.0.1:8000" > .env.local

echo "Building Next.js Application..."
npm run build

echo "Done building namow-client."
