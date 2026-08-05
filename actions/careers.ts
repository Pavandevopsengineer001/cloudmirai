'use server';

import { z } from 'zod';

const applicationSchema = z.object({
  jobId: z.string().min(1, 'Please select a role.'),
  fullName: z.string().min(2, 'Please enter your full name.'),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(6, 'Please enter a valid phone number.'),
  linkedin: z.string().url('Please enter a valid LinkedIn URL.').or(z.literal('')),
  message: z.string().min(10, 'Please tell us a bit about yourself.'),
  resumeName: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must consent to be contacted.' }),
  }),
});

export type ApplicationState = {
  errors?: Record<string, string[]>;
  success?: boolean;
  message?: string;
};

export async function submitApplication(
  _prev: ApplicationState | undefined,
  formData: FormData
): Promise<ApplicationState> {
  const parsed = applicationSchema.safeParse({
    jobId: formData.get('jobId'),
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    linkedin: formData.get('linkedin') || '',
    message: formData.get('message'),
    resumeName: formData.get('resumeName') || undefined,
    consent: formData.get('consent') === 'on' ? true : undefined,
  });

  if (!parsed.success) {
    const errors: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (value) errors[key] = value;
    }
    return { errors };
  }

  return {
    success: true,
    message:
      'Thank you for applying! Our talent team will review your application and reach out within 5 business days.',
  };
}
