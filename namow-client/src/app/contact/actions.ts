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
    return { success: false, message: 'Transmission rejected: Data formatting or Honeypot verification failed.', errors: parsed.error.flatten().fieldErrors };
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
      if (res.status === 422) {
        try {
          const errData = await res.json();
          return { success: false, message: errData.message || 'Validation Failed', errors: errData.errors || {} };
        } catch(e) {}
      }
      return { success: false, message: 'Failed to complete submission. Try again.' };
    }

    return { success: true, message: 'Message sent securely!' };
  } catch (error) {
    return { success: false, message: 'Platform error occurred. Administrators notified.' };
  }
}
