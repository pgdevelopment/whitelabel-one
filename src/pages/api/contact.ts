import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { siteConfig } from '../../config/site';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const data = await request.formData();
  if (String(data.get('_gotcha') || '').trim()) return new Response(null, { status: 204 });

  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (!name || !email || !message) return new Response(JSON.stringify({ error: siteConfig.contactSection.email.missingFieldsError }), { status: 400 });

  const host = import.meta.env.SMTP_HOST;
  const port = Number(import.meta.env.SMTP_PORT || 587);
  const user = import.meta.env.SMTP_USER;
  const pass = import.meta.env.SMTP_PASS;
  const to = import.meta.env.MAIL_TO || siteConfig.email;

  if (!host || !user || !pass) return new Response(JSON.stringify({ error: siteConfig.contactSection.email.smtpConfigError }), { status: 500 });

  const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
  await transporter.sendMail({
    from: `${siteConfig.name} <${user}>`,
    replyTo: email,
    to,
    subject: `${siteConfig.contactSection.email.subjectPrefix} ${name}`,
    text: `${siteConfig.contactSection.email.nameLabel}: ${name}\n${siteConfig.contactSection.email.emailLabel}: ${email}\n${siteConfig.contactSection.email.phoneLabel}: ${phone || siteConfig.contactSection.email.phoneFallback}\n\n${message}`,
  });

  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
