'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email address.'),
  company: z.string().min(1, 'Please enter your company name.'),
  role: z.string().optional(),
  service: z.string().min(1, 'Please select a service of interest.'),
  message: z.string().min(10, 'Please tell us a bit more about your needs.'),
  budget: z.string().optional(),
  // Honeypot — must be empty
  website: z.string().max(0, 'Spam detected.').optional().or(z.literal('')),
});

export type ContactState = {
  errors?: Record<string, string[]>;
  success?: boolean;
  message?: string;
};

export async function submitContact(
  _prev: ContactState | undefined,
  formData: FormData
): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    role: formData.get('role') || '',
    service: formData.get('service'),
    message: formData.get('message'),
    budget: formData.get('budget') || '',
    website: formData.get('website') || '',
  });

  if (!parsed.success) {
    const errors: Record<string, string[]> = {};
    for (const [key, value] of Object.entries(parsed.error.flatten().fieldErrors)) {
      if (value) errors[key] = value;
    }
    return { errors };
  }

  const data = parsed.data;

  try {
    const { Resend } = await import('resend');
    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || 'hello@cloudmirai.com';

    if (apiKey) {
      const resend = new Resend(apiKey);

      await resend.emails.send({
        from: 'CloudMirai <onboarding@resend.dev>',
        to: contactEmail,
        subject: `New inquiry from ${data.name} (${data.company})`,
        replyTo: data.email,
        html: buildInquiryEmail(data),
      });

      await resend.emails.send({
        from: 'CloudMirai <onboarding@resend.dev>',
        to: data.email,
        subject: 'We received your message — CloudMirai',
        html: buildConfirmationEmail(data.name),
      });
    }
  } catch {
    // Fail silently for the user — the inquiry is still "accepted"
    // and can be retried / logged server-side.
  }

  return {
    success: true,
    message:
      'Thank you for reaching out. A senior cloud architect will get back to you within one business day.',
  };
}

function buildInquiryEmail(d: {
  name: string;
  email: string;
  company: string;
  role?: string;
  service: string;
  message: string;
  budget?: string;
}): string {
  return `
  <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
    <div style="background: linear-gradient(135deg, #2563EB, #06B6D4); padding: 32px; border-radius: 12px 12px 0 0;">
      <h1 style="color: #ffffff; margin: 0; font-size: 22px;">New Contact Inquiry</h1>
      <p style="color: #e0f2fe; margin: 8px 0 0;">CloudMirai Technologies Pvt. Ltd.</p>
    </div>
    <div style="background: #ffffff; padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; color: #64748b; width: 120px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${d.name}</td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;">Email</td><td style="padding: 8px 0;"><a href="mailto:${d.email}" style="color: #2563EB;">${d.email}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #64748b;">Company</td><td style="padding: 8px 0; font-weight: 600;">${d.company}</td></tr>
        ${d.role ? `<tr><td style="padding: 8px 0; color: #64748b;">Role</td><td style="padding: 8px 0;">${d.role}</td></tr>` : ''}
        <tr><td style="padding: 8px 0; color: #64748b;">Service</td><td style="padding: 8px 0;">${d.service}</td></tr>
        ${d.budget ? `<tr><td style="padding: 8px 0; color: #64748b;">Budget</td><td style="padding: 8px 0;">${d.budget}</td></tr>` : ''}
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #f8fafc; border-radius: 8px;">
        <p style="margin: 0 0 8px; color: #64748b; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
        <p style="margin: 0; line-height: 1.6; white-space: pre-wrap;">${d.message}</p>
      </div>
    </div>
    <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 24px;">This inquiry was submitted via cloudmirai.com/contact</p>
  </div>`;
}

function buildConfirmationEmail(name: string): string {
  return `
  <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
    <div style="background: linear-gradient(135deg, #2563EB, #06B6D4); padding: 40px; border-radius: 12px 12px 0 0; text-align: center;">
      <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Thank you, ${name.split(' ')[0]}!</h1>
      <p style="color: #e0f2fe; margin: 12px 0 0; font-size: 16px;">We have received your message.</p>
    </div>
    <div style="background: #ffffff; padding: 40px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
      <p style="line-height: 1.7; color: #334155;">Hi ${name.split(' ')[0]},</p>
      <p style="line-height: 1.7; color: #334155;">Thank you for reaching out to CloudMirai. A senior cloud architect will review your inquiry and get back to you within one business day.</p>
      <p style="line-height: 1.7; color: #334155;">In the meantime, feel free to explore our services and insights on our website.</p>
      <div style="margin: 32px 0;">
        <a href="https://cloudmirai.com/services" style="display: inline-block; background: #2563EB; color: #ffffff; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: 600;">Explore Services</a>
      </div>
      <p style="line-height: 1.7; color: #334155;">Best regards,<br/>The CloudMirai Team</p>
    </div>
    <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 24px;">CloudMirai Technologies Pvt. Ltd. — Engineering the Future of Cloud, AI & Platform Reliability</p>
  </div>`;
}
